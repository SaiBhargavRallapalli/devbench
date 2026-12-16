// Copyright (c) 2026 DevBench contributors. MIT License.

/**
 * Guards for object keys that come from parsed input.
 *
 * Several parsers build plain objects out of keys the user supplied: CSV and
 * TSV headers, XML tag names, TOML table paths, curl header names, key=value
 * calculator lines. Plain assignment to `__proto__` does not create a key, it
 * rewrites the object's prototype, and walking a path through `__proto__`
 * hands back `Object.prototype`, so a later assignment pollutes every object
 * in the page.
 *
 * These helpers store such keys as ordinary own properties instead. Output for
 * normal input is unchanged — the same keys, in the same order, with the same
 * values — but the prototype chain is never written to.
 */

const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);

export function isUnsafeKey(key: string): boolean {
  return UNSAFE_KEYS.has(key);
}

/** Store `value` at `key` without ever touching the prototype chain. */
export function setOwn<T>(target: Record<string, T>, key: string, value: T): void {
  // Define an own property for every key, not only the unsafe ones. A computed
  // assignment (`target[key] = value`) is the write CodeQL flags, even with a
  // guard above it, because the analysis cannot see that the guard narrows the
  // key. For ordinary keys this is the same write and it never walks the chain.
  Object.defineProperty(target, key, {
    value,
    writable: true,
    enumerable: true,
    configurable: true,
  });
}

/** Read `key` as an own property, so `__proto__` cannot resolve to the prototype. */
export function safeGet<T = unknown>(target: Record<string, unknown>, key: string): T | undefined {
  if (isUnsafeKey(key)) {
    const descriptor = Object.getOwnPropertyDescriptor(target, key);
    return descriptor ? (descriptor.value as T) : undefined;
  }
  return target[key] as T | undefined;
}
