import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { makeServer } from "../../../server/tools.ts";
import { clientAddress, makeLimiter } from "../../../server/limit.ts";

const MAX_BODY = 32768;
const take = makeLimiter(60, 60_000);

// A JSON-RPC batch can hold many tool calls, so each one counts.
async function callCount(request: Request) {
  const body = await request.clone().text();
  if (body.length > MAX_BODY) return 1; // The transport rejects it.
  try {
    const message = JSON.parse(body);
    return Array.isArray(message) ? Math.max(1, message.length) : 1;
  } catch {
    return 1;
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (
    origin &&
    origin !== new URL(request.url).origin &&
    origin !== `http://${host}` &&
    origin !== `https://${host}`
  ) {
    return new Response(null, { status: 403 });
  }
  const wait = take(clientAddress(request.headers), await callCount(request));
  if (wait) {
    return Response.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32000,
          message: `Too many requests. Try again in ${wait} seconds.`,
        },
      },
      { status: 429, headers: { "Retry-After": String(wait) } },
    );
  }
  const server = makeServer(new URL(request.url).origin);
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
    maxRequestBodySize: MAX_BODY,
  });
  await server.connect(transport);
  try {
    return await transport.handleRequest(request);
  } finally {
    await server.close();
  }
}
