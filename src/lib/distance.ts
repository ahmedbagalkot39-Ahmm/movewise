/**
 * Calculates the distance between two points on Earth using the Haversine formula
 * @param lat1 Latitude of point 1
 * @param lon1 Longitude of point 1
 * @param lat2 Latitude of point 2
 * @param lon2 Longitude of point 2
 * @returns Distance in kilometers
 */
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Estimates commute time based on distance
 * @param distanceKm Distance in kilometers
 * @param mode 'driving' | 'transit' | 'walking'
 * @returns Estimated time in minutes
 */
export function estimateCommuteTime(distanceKm: number, mode: 'driving' | 'transit' | 'walking' = 'driving'): number {
  const speeds = {
    driving: 25, // km/h (average city speed with traffic)
    transit: 20, // km/h
    walking: 5   // km/h
  };

  const speed = speeds[mode];
  const timeHours = distanceKm / speed;
  let timeMinutes = Math.round(timeHours * 60);

  // Add buffer for signals/traffic/stops
  if (mode === 'driving') timeMinutes += 5;
  if (mode === 'transit') timeMinutes += 10;
  
  return timeMinutes;
}
