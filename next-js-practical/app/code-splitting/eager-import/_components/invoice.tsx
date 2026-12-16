"use client";

import { useState } from "react";
// Included with this page's client code, before the download button is clicked.
import { jsPDF } from "jspdf";

export default function Invoice() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function downloadInvoice() {
    setLoading(true);
    setError("");

    try {
      const pdf = new jsPDF();

      pdf.text("Invoice #INV-101", 20, 20);
      pdf.text("Customer: Alex", 20, 35);
      pdf.text("Product: Wireless Keyboard", 20, 50);
      pdf.text("Total: AED 250", 20, 65);

      pdf.save("invoice-101.pdf");
    } catch {
      setError("Could not generate the invoice. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">Your order</h2>

      <p>Wireless Keyboard — AED 250</p>

      <button
        className="btn-primary"
        disabled={loading}
        onClick={downloadInvoice}
      >
        {loading ? "Preparing invoice..." : "Download invoice"}
      </button>

      {error && <p role="alert">{error}</p>}
    </section>
  );
}
