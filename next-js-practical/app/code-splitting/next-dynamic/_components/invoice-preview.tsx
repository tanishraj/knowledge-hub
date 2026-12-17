"use client";

export default function InvoicePreview() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">Invoice INV-101</h2>
      <table className="w-full text-left">
        <caption className="mb-2 text-left">Sample invoice preview</caption>
        <thead>
          <tr className="border-b">
            <th scope="col" className="py-2">Product</th>
            <th scope="col" className="py-2">Amount (AED)</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="py-2">Wireless Keyboard</td>
            <td className="py-2">250</td>
          </tr>
          <tr className="border-b">
            <td className="py-2">Wireless Mouse</td>
            <td className="py-2">150</td>
          </tr>
        </tbody>
        <tfoot>
          <tr className="font-bold">
            <th scope="row" className="py-2">Total</th>
            <td className="py-2">400</td>
          </tr>
        </tfoot>
      </table>
    </section>
  );
}
