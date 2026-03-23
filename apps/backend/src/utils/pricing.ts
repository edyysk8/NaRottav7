export function estimatePrice(distanceKm: number, durationMin: number) {
  const base = 4.5;
  const perKm = 2.3;
  const perMin = 0.45;
  return Number((base + distanceKm * perKm + durationMin * perMin).toFixed(2));
}
