export function meterUsage(used, included, hardCap) {
  if (used + 1 > hardCap) return { allowed: false, overage: Math.max(0, used - included) };
  return { allowed: true, overage: Math.max(0, used + 1 - included) };
}
