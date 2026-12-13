import { useMemo } from "react";
import QRCode from "qrcode";

/** A real, scannable QR code drawn as crisp SVG (no network, no images). */
export function RealQR({
  value,
  className = "",
  label,
}: {
  value: string;
  className?: string;
  label?: string;
}) {
  const { size, path } = useMemo(() => {
    const qr = QRCode.create(value, { errorCorrectionLevel: "M" });
    const n = qr.modules.size;
    let d = "";
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) if (qr.modules.get(x, y)) d += `M${x + 4} ${y + 4}h1v1h-1z`;
    return { size: n + 8, path: d };
  }, [value]);
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className={`block aspect-square w-full ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={label ?? "باركود"}
    >
      <rect width={size} height={size} fill="#fff" />
      <path d={path} fill="currentColor" />
    </svg>
  );
}
