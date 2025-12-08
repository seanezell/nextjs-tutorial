export function sanitizeForRender<T>(data: T): T {
  if (data === null || typeof data !== 'object') return data;
  
  if (Array.isArray(data)) {
    return data.map(sanitizeForRender) as T;
  }
  
  const sanitized = { ...data };
  const dangerousKeys = ['$$typeof', 'type', 'props', 'ref', '_owner', '_store'];
  
  for (const key of dangerousKeys) {
    if (key in sanitized) {
      delete (sanitized as Record<string, unknown>)[key];
    }
  }
  
  return sanitized;
}
