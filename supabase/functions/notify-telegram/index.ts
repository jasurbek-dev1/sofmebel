import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const formatSoM = (value: number): string =>
  new Intl.NumberFormat("ru-RU").format(value) + " so'm";

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    const chatId = Deno.env.get("TELEGRAM_CHAT_ID") ?? "@sofmebel_orders";

    if (!botToken) {
      return new Response(
        JSON.stringify({ error: "TELEGRAM_BOT_TOKEN secret not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    );

    const body = await req.json().catch(() => ({}));
    const orderId: string | undefined = body.order_id;
    const order = body.order;

    let payload = order;
    if (!payload && orderId) {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("id", orderId)
        .maybeSingle();
      if (error) throw error;
      payload = data;
    }

    if (!payload) {
      return new Response(
        JSON.stringify({ error: "No order provided" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const items = Array.isArray(payload.items) ? payload.items : [];
    const lines = items.map(
      (i: any, idx: number) =>
        `${idx + 1}. ${i.name} (${i.color_name}) — ${formatSoM(i.unit_price)} × ${i.qty} = ${formatSoM(i.unit_price * i.qty)}`,
    );

    let dimText = "";
    if (payload.custom_dimensions) {
      const d = payload.custom_dimensions;
      dimText =
        `\n📐 Maxsus o'lcham: ${d.width}×${d.height}×${d.depth} sm — ${formatSoM(d.custom_price)}`;
    }

    const text =
      `🛋 SOF MEBEL — Yangi buyurtma\n\n` +
      `👤 Ism: ${payload.customer_name}\n` +
      `📞 Tel: ${payload.customer_phone}\n` +
      `📍 Manzil: ${payload.customer_address}\n\n` +
      `🧾 Buyurtmalar:\n${lines.join("\n")}${dimText}\n\n` +
      `💰 Umumiy: ${formatSoM(payload.total)}\n` +
      `🕒 ${new Date(payload.created_at || Date.now()).toLocaleString("ru-RU")}`;

    const tgRes = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      },
    );

    let tgOk = tgRes.ok;
    if (!tgOk) {
      const tgErr = await tgRes.text();
      console.error("Telegram send failed:", tgErr);
    }

    await supabase
      .from("orders")
      .update({ telegram_sent: tgOk })
      .eq("id", payload.id);

    return new Response(
      JSON.stringify({ success: true, telegram_sent: tgOk }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (err) {
    console.error("notify-telegram error:", err);
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
