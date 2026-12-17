export async function readApiHealth(signal: AbortSignal) {
  const response = await fetch('/api/health', {signal});
  return response.ok;
}
