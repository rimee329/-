import { FieldTripPlace } from '../types';
import { SEOUL_GYEONGGI_PLACES } from './places/seoulGyeonggi';
import { GYEONGSANG_PLACES } from './places/gyeongsang';
import { CHUNGCHEONG_PLACES } from './places/chungcheong';
import { GANGWON_JEOLLA_PLACES } from './places/gangwonJeolla';
import { JEJU_PLACES } from './places/jeju';

export const REAL_FIELD_TRIP_PLACES: FieldTripPlace[] = [
  ...SEOUL_GYEONGGI_PLACES,
  ...GYEONGSANG_PLACES,
  ...CHUNGCHEONG_PLACES,
  ...GANGWON_JEOLLA_PLACES,
  ...JEJU_PLACES,
];
