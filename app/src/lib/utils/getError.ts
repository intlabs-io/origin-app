export default function getError(value: unknown): Error {
  if (value instanceof Error) return value;
  // Value is json object with message key
  if (typeof value === 'object' && value !== null && 'message' in value)
    return new Error((value as { message: string }).message);
  // Value is string
  if (typeof value === 'string') return new Error(value);

  // Don't know what value is, try to stringify it
  let stringified = '[Unable to stringify the thrown value]';
  try {
    stringified = JSON.stringify(value);
  } catch {}

  return new Error(stringified);
}
