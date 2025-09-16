import { QRCodeCanvas } from "qrcode.react";

export default function QRTest() {
  return (
    <div className="p-4">
      <QRCodeCanvas value="https://example.com" size={200} />
    </div>
  );
}
