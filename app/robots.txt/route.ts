import { siteUrl } from "@/lib/site";

/**
 * Explicit crawler permissions.
 *
 * Sodoh wants to be found and cited everywhere, so every named search
 * and AI agent below is allowed across the public site. Only the admin
 * area and API endpoints are disallowed. The wildcard group is the
 * fallback for any crawler not named here.
 *
 * `Content-Signal` (the ai-train / search / ai-input signal) states the
 * intent explicitly for agents that read it: training use, search
 * indexing and AI-input (RAG/answers) are all permitted.
 *
 * This is a route handler rather than robots.ts because Next's metadata
 * robots builder cannot emit the Content-Signal line or grouped agents
 * with per-group signals.
 */

// Search engines (Yahoo Search is powered by Bing/bingbot; DuckDuckBot
// covers DuckDuckGo search and DuckAssistBot its AI answers).
const searchCrawlers = [
  "Googlebot",
  "bingbot",
  "DuckDuckBot",
  "DuckAssistBot",
  "YandexBot",
  "Applebot",
  "Meta-WebIndexer",
  "Amzn-SearchBot",
];

// AI answer/search crawlers and user-triggered fetchers that retrieve
// pages to answer live questions.
const aiSearchCrawlers = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot-Extended",
  "Meta-ExternalFetcher",
  "Amzn-User",
];

// AI training / index crawlers. Allowed on purpose: being in their
// corpora is how the brand surfaces in AI search results.
// Note: "anthropic-ai" is Anthropic's legacy token and the Cohere
// tokens are not currently documented by Cohere; both are allowed
// here anyway (harmless), but they are not relied on.
const aiTrainingCrawlers = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "CCBot",
  "Meta-ExternalAgent",
  "cohere-ai",
  "cohere-training-data",
  "Amazonbot",
];

function group(userAgents: string[], signal?: string): string {
  return [
    ...userAgents.map((agent) => `User-Agent: ${agent}`),
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /api",
    ...(signal ? [`Content-Signal: ${signal}`] : []),
  ].join("\n");
}

const ALLOW_ALL = "ai-train=yes, search=yes, ai-input=yes";

export function GET() {
  const body = [
    "# Sodoh Nigeria Limited (Sodoh Nigeria Ltd) — https://sodohnigerialtd.com",
    "# AI-readable summary of this site: https://sodohnigerialtd.com/llms.txt",
    "",
    group(["*"], ALLOW_ALL),
    "",
    group(searchCrawlers, ALLOW_ALL),
    "",
    group(aiSearchCrawlers, ALLOW_ALL),
    "",
    group(aiTrainingCrawlers, ALLOW_ALL),
    "",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    `Host: ${siteUrl}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
