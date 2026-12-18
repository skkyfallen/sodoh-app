/**
 * Serves the IndexNow key file for domain verification
 * (https://sodohnigerialtd.com/indexnow-key.txt must contain only
 * the INDEXNOW_KEY value). Returns 404 until the key is configured,
 * so an unset deployment never publishes a bogus key file.
 */
export function GET() {
  const key = process.env.INDEXNOW_KEY;
  if (!key) return new Response("Not found", { status: 404 });
  return new Response(key, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
