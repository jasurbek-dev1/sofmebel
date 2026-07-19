export const TELEGRAM_BOT_USERNAME = 'SofMebelBot';
export const TELEGRAM_CHAT_ID = '@sofmebel_orders';

export const formatSoM = (value: number): string =>
  new Intl.NumberFormat('ru-RU').format(value) + " so'm";

export const formatSoMShort = (value: number): string => {
  const formatted = new Intl.NumberFormat('ru-RU').format(value);
  return `${formatted} so'mdan`;
};

export const installmentPerMonth = (price: number, months = 12): number =>
  Math.round(price / months);

export const buildTelegramOrderUrl = (payload: {
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  items: { name: string; color_name: string; unit_price: number; qty: number }[];
  total: number;
}): string => {
  const lines = payload.items.map(
    (i, idx) =>
      `${idx + 1}. ${i.name} (${i.color_name}) — ${formatSoM(i.unit_price)} × ${i.qty} = ${formatSoM(i.unit_price * i.qty)}`,
  );
  const text =
    `🛋 SOF MEBEL — Yangi buyurtma\n\n` +
    `👤 Ism: ${payload.customer_name}\n` +
    `📞 Tel: ${payload.customer_phone}\n` +
    `📍 Manzil: ${payload.customer_address}\n\n` +
    `🧾 Buyurtmalar:\n${lines.join('\n')}\n\n` +
    `💰 Umumiy: ${formatSoM(payload.total)}`;
  return `https://t.me/${TELEGRAM_BOT_USERNAME}?start=${encodeURIComponent(text)}`;
};
