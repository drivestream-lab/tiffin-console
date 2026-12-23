export async function placedOrders() {
  return (await fetch("/api/orders?status=placed", { cache: "no-store" })).json();
}

export async function answer(orderId: string, choice: "accept" | "cancel") {
  const res = await fetch(`/api/orders/${orderId}/${choice}`, { method: "POST" });
  if (!res.ok) throw new Error("order_already_answered");
  return res.json();
}
