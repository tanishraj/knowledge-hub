import "server-only";

const products = [
  { id: "keyboard", name: "Wireless Keyboard", stock: 12 },
  { id: "monitor", name: "USB-C Monitor", stock: 2 },
  { id: "mouse", name: "Wireless Mouse", stock: 20 },
];

export default function InventoryReport() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">Inventory report</h2>
      <table className="w-full text-left">
        <caption className="mb-2 text-left">Sample inventory levels</caption>
        <thead>
          <tr className="border-b">
            <th scope="col" className="py-2">Product</th>
            <th scope="col" className="py-2">In stock</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b">
              <td className="py-2">{product.name}</td>
              <td className="py-2">{product.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
