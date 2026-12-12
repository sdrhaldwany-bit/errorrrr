const cors = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "content-type",
};
const reply = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", ...cors, "cache-control": "no-store" }
});
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (url.pathname === "/api/health") {
      return reply({ ok: true, model: "global.amazon.ergo-1.0", configured: Boolean(env.AWS_BEARER_TOKEN_BEDROCK) });
    }
    if (url.pathname === "/api/chat" && request.method === "POST") {
      if (!env.AWS_BEARER_TOKEN_BEDROCK) {
        return reply({ error: "الموقع جاهز، لكن لم تتم إضافة مفتاح Amazon Bedrock إلى أسرار Cloudflare بعد." }, 503);
      }
      let data;
      try { data = await request.json(); } catch { return reply({ error: "صيغة الطلب غير صحيحة." }, 400); }
      const messages = Array.isArray(data.messages) ? data.messages : [];
      if (!messages.length || messages.length > 30) return reply({ error: "أرسل محادثة تحتوي على رسالة واحدة على الأقل." }, 400);
      const clean = messages.map(m => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: [{ type: "text", text: String(m.content || "").slice(0, 20000) }]
      }));
      if (!clean.some(m => m.role === "user" && m.content[0].text.trim())) return reply({ error: "اكتب رسالة أولاً." }, 400);
      const region = env.AWS_REGION || "us-west-2";
      const model = env.ERGO_MODEL_ID || "global.amazon.ergo-1.0";
      const endpoint = "https://bedrock-runtime." + region + ".amazonaws.com/openai/v1/chat/completions";
      try {
        const upstream = await fetch(endpoint, {
          method: "POST",
          headers: {
            "authorization": "Bearer " + env.AWS_BEARER_TOKEN_BEDROCK,
            "content-type": "application/json"
          },
          body: JSON.stringify({
            model,
            messages: clean,
            max_tokens: 8192,
            temperature: 0.7
          })
        });
        const result = await upstream.json().catch(() => ({}));
        if (!upstream.ok) {
          const detail = result?.error?.message || result?.message || "Amazon Bedrock رفض الطلب.";
          return reply({ error: "خطأ من Amazon Bedrock: " + String(detail).slice(0, 500) }, upstream.status);
        }
        const text = result?.choices?.[0]?.message?.content;
        const answer = Array.isArray(text) ? text.map(x => x.text || "").join("") : String(text || "");
        return reply({ reply: answer, model });
      } catch (error) {
        return reply({ error: "تعذر الوصول إلى Amazon Bedrock. تحقق من إعدادات الاتصال." }, 502);
      }
    }
    if (url.pathname.startsWith("/api/")) return reply({ error: "المسار غير موجود." }, 404);
    try { return await env.ASSETS.fetch(request); }
    catch { return new Response("ERGO AI", { status: 404 }); }
  }
};