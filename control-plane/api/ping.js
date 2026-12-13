// GET /api/ping — Upstash connectivity probe for setup debugging.
// curl -H "Authorization: Bearer $ORCAGRID_TOKEN" https://<your-vercel>/api/ping
// On any failure the error includes Upstash's HTTP status + response body.
const { handler, store } = require("../lib/auth");

module.exports = handler(async (req, res) => {
  const [r] = await store.pipeline([["PING"]]);
  return res.json({ ok: true, pong: (r && r.result) || null });
});
