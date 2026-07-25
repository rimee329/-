import { AchievementStandard, CategoryType, FieldTripPlace, GradeType, RecommendedPlace, School } from '../types';
import { getStandardsByGrade } from '../data/curriculumData';

/**
 * Calculates straight line distance (in km) between two geographical points using the Haversine formula.
 */
export function calculateHaversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return Math.round(distance * 10) / 10; // Round to 1 decimal place
}

/**
 * Estimates school bus travel time in minutes based on distance.
 * Assumes average speed of 45 km/h (including city traffic and signals).
 */
export function estimateDriveTimeMins(distanceKm: number): number {
  const avgSpeedKmH = 45;
  const hours = distanceKm / avgSpeedKmH;
  const minutes = Math.round(hours * 60);
  return Math.max(10, minutes); // Minimum 10 minutes
}

/**
 * Formats travel time to human readable Korean string (e.g., "약 40분", "약 1시간 15분")
 */
export function formatTravelTime(minutes: number): string {
  if (minutes < 60) {
    return `약 ${minutes}분`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) {
    return `약 ${hours}시간`;
  }
  return `약 ${hours}시간 ${mins}분`;
}

/**
 * Filters and ranks field trip places based on school location, selected grade, radius, category, and sort preference.
 */
export function recommendFieldTripPlaces(
  places: FieldTripPlace[],
  school: School,
  grade: GradeType,
  maxRadiusKm: number = 100,
  selectedCategories: CategoryType[] = [],
  sortBy: 'distance' | 'relevance' = 'relevance',
  searchQuery: string = ''
): RecommendedPlace[] {
  const gradeStandards = getStandardsByGrade(grade);
  const gradeCodes = gradeStandards.map((s) => s.code);

  const results: RecommendedPlace[] = [];

  for (const place of places) {
    // 1. Calculate distance
    const dist = calculateHaversineDistance(school.lat, school.lng, place.lat, place.lng);

    // 2. Distance radius check (PRD: Filter within 100km radius or configurable setting)
    if (dist > maxRadiusKm) {
      continue;
    }

    // 3. Category filter check
    if (selectedCategories.length > 0 && !selectedCategories.includes(place.category)) {
      continue;
    }

    // 4. Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      const matchName = place.name.toLowerCase().includes(q);
      const matchAddress = place.address.toLowerCase().includes(q);
      const matchSummary = place.summary.toLowerCase().includes(q);
      if (!matchName && !matchAddress && !matchSummary) {
        continue;
      }
    }

    // 5. Match achievement standards for this grade
    const matchedStandardsDetails: AchievementStandard[] = [];
    for (const code of place.achievementStandards) {
      const std = gradeStandards.find((s) => s.code === code);
      if (std) {
        matchedStandardsDetails.push(std);
      }
    }

    const matchedStandardsCount = matchedStandardsDetails.length;

    // Check if place explicitly lists target grade or has matched standards
    const matchesTargetGrade = place.targetGrades.includes(grade);

    // Calculate Relevance Score
    // Higher score for more matched standards, target grade match, and closer distance
    let relevanceScore = matchedStandardsCount * 30 + (matchesTargetGrade ? 20 : 0);
    // Distance bonus (up to 30 points for being closer)
    const distanceFactor = Math.max(0, 30 - dist / 3);
    relevanceScore += distanceFactor;

    results.push({
      ...place,
      distanceKm: dist,
      estimatedDriveTimeMins: estimateDriveTimeMins(dist),
      matchedStandardsCount,
      matchedStandardsDetails,
      relevanceScore: Math.round(relevanceScore),
    });
  }

  // Sorting
  results.sort((a, b) => {
    if (sortBy === 'distance') {
      return a.distanceKm - b.distanceKm;
    } else {
      // Sort by relevance score (matching standards count then distance)
      if (b.matchedStandardsCount !== a.matchedStandardsCount) {
        return b.matchedStandardsCount - a.matchedStandardsCount;
      }
      return a.distanceKm - b.distanceKm;
    }
  });

  return results;
}
