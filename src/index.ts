/** Returns an existing value, or stores and returns factory's result. */
export function getOrSet<K, V>(
  map: Map<K, V>,
  key: K,
  factory: (key: K) => V,
): V {
  if (map.has(key)) return map.get(key) as V;
  const value = factory(key);
  map.set(key, value);
  return value;
}
