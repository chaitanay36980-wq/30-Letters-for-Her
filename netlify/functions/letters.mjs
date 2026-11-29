import { getStore } from "@netlify/blobs";
import seed from "./seed.json" with { type: "json" };
import { validToken, unauthorized } from "./auth-utils.mjs";

export default async (req) => {
  if (!validToken(req)) return unauthorized();

  try {
    const store = getStore("loveletters");
    const saved = await store.get("letters", { type: "json" });

    return new Response(JSON.stringify(saved ?? seed), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Letters loading error:", error);

    return new Response(JSON.stringify(seed), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
};
