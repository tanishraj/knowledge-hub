import "server-only";

const orders = [
  { id: "INV-101", product: "Wireless Keyboard", total: 250 },
  { id: "INV-102", product: "USB-C Monitor", total: 1200 },
  { id: "INV-103", product: "Wireless Mouse", total: 150 },
];

export default function SalesReport() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">Sales report</h2>
      <table className="w-full text-left">
        <caption className="mb-2 text-left">Sample invoice sales (AED)</caption>
        <thead>
          <tr className="border-b">
            <th scope="col" className="py-2">Invoice</th>
            <th scope="col" className="py-2">Product</th>
            <th scope="col" className="py-2">Total (AED)</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b">
              <td className="py-2">{order.id}</td>
              <td className="py-2">{order.product}</td>
              <td className="py-2">{order.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
