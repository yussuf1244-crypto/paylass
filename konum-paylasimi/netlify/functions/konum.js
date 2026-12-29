import { getStore } from "@netlify/blobs";

function corsHeaders() {
  return {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export default async (req) => {
  const store = getStore("konumlar");

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders() });
  }

  if (req.method === "POST") {
    let body;
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: "Geçersiz JSON." }), {
        status: 400,
        headers: corsHeaders(),
      });
    }

    const { latitude, longitude, accuracy, timestamp } = body || {};

    if (typeof latitude !== "number" || typeof longitude !== "number") {
      return new Response(
        JSON.stringify({ error: "latitude ve longitude (sayı) gerekli." }),
        { status: 400, headers: corsHeaders() }
      );
    }

    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const entry = {
      id,
      latitude,
      longitude,
      accuracy: typeof accuracy === "number" ? accuracy : null,
      timestamp: timestamp || new Date().toISOString(),
    };

    await store.setJSON(id, entry);

    return new Response(JSON.stringify({ ok: true, id }), {
      status: 200,
      headers: corsHeaders(),
    });
  }

  if (req.method === "GET") {
    const { blobs } = await store.list();
    const entries = (
      await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" })))
    ).filter(Boolean);

    entries.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    return new Response(JSON.stringify(entries), {
      status: 200,
      headers: corsHeaders(),
    });
  }

  return new Response("Method Not Allowed", {
    status: 405,
    headers: corsHeaders(),
  });
};

export const config = {
  path: "/api/konum",
};
