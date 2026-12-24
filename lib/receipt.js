import { jsPDF } from "jspdf";

const green = [27, 52, 25], gold = [226, 166, 20], ink = [28, 42, 26], gray = [100, 110, 98];
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 48 48"><circle cx="24" cy="24" r="23" fill="#2F5D2C" stroke="#E2A614" stroke-width="1.5"/><path d="M12 31.5h24l-3.2 8.5H15.2z" fill="#E2A614"/><path d="M24 32V19" stroke="#F4F6EE" stroke-width="2.4" stroke-linecap="round"/><path d="M24 23c-.6-6.4-5.6-8.6-11-7.4.2 5.6 4.8 8.6 11 7.4z" fill="#F4F6EE"/><path d="M24 20c.6-6.4 5.6-8.6 11-7.4-.2 5.6-4.8 8.6-11 7.4z" fill="#F6E3A1"/></svg>`;

const taka = (n) => `BDT ${Number(n).toLocaleString("en-US")}`;
const date = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

// The site logo as a PNG, drawn in the browser
const logoPng = () => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    canvas.getContext("2d").drawImage(img, 0, 0, 256, 256);
    resolve(canvas.toDataURL("image/png"));
  };
  img.onerror = reject;
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(logoSvg)}`;
});

export async function downloadReceipt(order) {
  const logo = await logoPng();
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210;
  const text = (value, x, y, opts = {}, size = 10, style = "normal", color = ink) => {
    doc.setFont("helvetica", style); doc.setFontSize(size); doc.setTextColor(...color);
    doc.text(String(value), x, y, opts);
  };

  // Watermark: a faint logo and a diagonal brand name behind everything
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.06 }));
  doc.addImage(logo, "PNG", 45, 95, 120, 120);
  text("KRISHIHAAT", 40, 238, { angle: 35 }, 56, "bold", green);
  doc.restoreGraphicsState();

  // Header
  doc.setFillColor(...green); doc.rect(0, 0, W, 40, "F");
  doc.setFillColor(...gold); doc.rect(0, 40, W, 1.6, "F");
  doc.addImage(logo, "PNG", 14, 8, 24, 24);
  text("KrishiHaat", 42, 20, {}, 22, "bold", [255, 255, 255]);
  text("Farm-to-home harvest pre-orders", 42, 27, {}, 9, "normal", [246, 227, 161]);
  text("PAYMENT RECEIPT", W - 14, 18, { align: "right" }, 14, "bold", gold);
  text(`No. ${order.tranId}`, W - 14, 26, { align: "right" }, 9, "normal", [255, 255, 255]);

  // Buyer and order details
  const label = (t, x, y) => text(t, x, y, {}, 8, "bold", gray);
  label("BILLED TO", 14, 56);
  [order.buyerName, order.buyerEmail, order.buyerPhone, ...doc.splitTextToSize(`${order.deliveryAddress}, ${order.deliveryDistrict}`, 80)]
    .forEach((line, i) => text(line, 14, 63 + i * 5.5, {}, i === 0 ? 11 : 10, i === 0 ? "bold" : "normal"));
  label("ORDER DETAILS", 120, 56);
  [["Date", date(order.createdAt || Date.now())], ["Payment", "Online, card (Stripe)"], ["Farm", order.farmName], ["Expected harvest", date(order.harvestDate)]]
    .forEach(([k, v], i) => { text(k, 120, 63 + i * 5.5, {}, 10, "normal", gray); text(v, 160, 63 + i * 5.5, {}, 10, "bold"); });

  // Items table
  let y = 100;
  doc.setFillColor(...green); doc.rect(14, y, W - 28, 9, "F");
  [["Description", 17, "left"], ["Qty", 120, "right"], ["Rate", 150, "right"], ["Amount", W - 17, "right"]]
    .forEach(([t, x, align]) => text(t, x, y + 6, { align }, 9, "bold", [255, 255, 255]));
  const rows = [
    [`${order.batchTitle} (${order.cropName})`, `${order.quantityKg} kg`, taka(order.pricePerKg), taka(order.quantityKg * order.pricePerKg)],
    ["Delivery charge", "1", taka(order.deliveryCharge), taka(order.deliveryCharge)],
  ];
  y += 9;
  rows.forEach(([desc, qty, rate, amount]) => {
    const lines = doc.splitTextToSize(desc, 90);
    text(lines, 17, y + 7, {}, 10);
    text(qty, 120, y + 7, { align: "right" }, 10); text(rate, 150, y + 7, { align: "right" }, 10); text(amount, W - 17, y + 7, { align: "right" }, 10, "bold");
    y += 4 + lines.length * 5.5 + 3;
    doc.setDrawColor(216, 223, 203); doc.line(14, y, W - 14, y);
  });

  // Total and PAID stamp
  doc.setFillColor(244, 246, 238); doc.roundedRect(110, y + 6, W - 124, 16, 2, 2, "F");
  text("Total paid", 115, y + 16.5, {}, 11, "bold", gray);
  text(taka(order.totalAmount), W - 17, y + 17, { align: "right" }, 15, "bold", green);
  doc.setDrawColor(...green); doc.setLineWidth(0.8); doc.roundedRect(14, y + 7, 42, 14, 2, 2);
  text("PAID", 35, y + 17, { align: "center" }, 18, "bold", green);

  // Footer
  doc.setDrawColor(...gold); doc.setLineWidth(0.6); doc.line(14, 268, W - 14, 268);
  text("Thank you for buying straight from the farmer.", W / 2, 276, { align: "center" }, 11, "bold", green);
  text("This is a computer generated receipt and needs no signature.", W / 2, 282, { align: "center" }, 8.5, "normal", gray);
  text(`hello@krishihaat.com   |   +880 1700 000000   |   ${window.location.origin}`, W / 2, 288, { align: "center" }, 8.5, "normal", gray);

  doc.save(`KrishiHaat-Receipt-${order.tranId}.pdf`);
}
