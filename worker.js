import { DurableObject } from "cloudflare:workers";

// Must match the data-gift values in gift-registry.html.
const GIFTS = ["mug", "wine-rack", "glasses"];

export class Registry extends DurableObject {
  async list() {
    return [...(await this.ctx.storage.list()).keys()];
  }

  async set(id, claimed) {
    if (claimed) await this.ctx.storage.put(id, true);
    else await this.ctx.storage.delete(id);
    return this.list();
  }
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/api/gifts") return new Response("Not found", { status: 404 });

    const registry = env.REGISTRY.get(env.REGISTRY.idFromName("gifts"));
    const headers = { "Cache-Control": "no-store" };

    if (request.method === "GET") return Response.json(await registry.list(), { headers });
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });

    const isJson = request.headers.get("Content-Type")?.startsWith("application/json");
    const body = isJson ? await request.json().catch(() => null) : null;
    if (!GIFTS.includes(body?.id) || typeof body.claimed !== "boolean") return new Response("Bad request", { status: 400 });

    return Response.json(await registry.set(body.id, body.claimed), { headers });
  }
};
