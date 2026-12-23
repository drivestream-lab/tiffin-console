"use client";
import { useEffect, useState } from "react";
import { answer, placedOrders } from "../../lib/orders";

type Row = { id: string; restaurant_id: string; placed_at: string; phone?: string };

export default function OpenOrders() {
  const [rows, setRows] = useState<Row[]>([]);
  const load = async () => {
    const orders: Row[] = await placedOrders();
    const withPhone = orders.map(async (o) => ({
      ...o,
      phone: (await (await fetch(`/api/restaurants/${o.restaurant_id}`)).json()).phone,
    }));
    setRows(await Promise.all(withPhone));
  };
  useEffect(() => void load(), []);
  return (
    <table>
      <tbody>
        {rows.map((o) => (
          <tr key={o.id}>
            <td>{o.id}</td>
            <td>{o.placed_at}</td>
            <td>{o.phone}</td>
            <td><button onClick={() => answer(o.id, "accept").then(load)}>Accept</button></td>
            <td><button onClick={() => answer(o.id, "cancel").then(load)}>Cancel</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
