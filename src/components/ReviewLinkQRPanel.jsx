import React from "react";
import { QRCodeCanvas } from "qrcode.react"; // ✅ Sahi import

export default function ReviewLinkQRPanel({ productId = "12345" }) {
  const reviewLink = `http://localhost:3000/review-form?productId=${productId}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(reviewLink);
    alert("✅ Review link copied!");
  };

  const downloadQR = () => {
    const canvas = document.getElementById("qr-code");
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = `review-${productId}.png`;
    link.click();
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Review link & QR code</h2>

      <div className="bg-blue-50 border border-blue-200 text-sm text-blue-800 px-4 py-3 rounded mb-4">
        🔹 Use QR codes and review links to collect more reviews.
      </div>

      <div className="mb-6">
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          Review link
        </label>
        <div className="flex">
          <input
            type="text"
            readOnly
            value={reviewLink}
            className="flex-1 rounded-l border border-gray-300 px-3 py-2 text-sm bg-gray-100"
          />
          <button
            onClick={copyToClipboard}
            className="bg-gray-200 hover:bg-gray-300 text-sm px-4 rounded-r"
          >
            📋 Copy
          </button>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          QR code preview
        </label>

        <div className="flex items-center gap-6">
          <div className="p-4 border rounded bg-white shadow">
            <QRCodeCanvas // ✅ Yeh change kiya hai
              id="qr-code"
              value={reviewLink}
              size={160}
              bgColor="#ffffff"
              fgColor="#000000"
              level="H"
              includeMargin={true}
            />
          </div>
          <div>
            <button
              onClick={downloadQR}
              className="bg-black hover:bg-gray-800 text-white px-5 py-2 rounded"
            >
              ⬇️ Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
