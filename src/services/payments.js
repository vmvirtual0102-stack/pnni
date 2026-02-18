export async function createPix(amount, orderId) {
  const payload = { amount, orderId };
  try {
    const res = await fetch('/api/mock-pix', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (res.ok) {
      const data = await res.json();
      return data;
    }
  } catch {}
  const code = `000201PIXMOCK${orderId}${amount.toFixed(2)}`;
  return { qrCode: code, copiaECola: code };
}
