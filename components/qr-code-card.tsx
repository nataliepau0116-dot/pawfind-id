"use client";

import { Download, QrCode } from "lucide-react";
import QRCode from "qrcode";
import { useEffect, useMemo, useState } from "react";

type QrCodeCardProps = {
  petName: string;
  publicUrl: string;
};

export function QrCodeCard({ petName, publicUrl }: QrCodeCardProps) {
  const [dataUrl, setDataUrl] = useState<string>("");
  const downloadName = useMemo(() => `${petName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-qr.png`, [petName]);

  useEffect(() => {
    let alive = true;

    QRCode.toDataURL(publicUrl, {
      errorCorrectionLevel: "H",
      margin: 2,
      width: 720,
      color: {
        dark: "#172026",
        light: "#ffffff"
      }
    }).then((url) => {
      if (alive) {
        setDataUrl(url);
      }
    });

    return () => {
      alive = false;
    };
  }, [publicUrl]);

  return (
    <section className="panel p-5">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-teal/10 text-teal">
          <QrCode size={22} aria-hidden />
        </span>
        <div>
          <h2 className="text-lg font-black text-ink">QR code</h2>
          <p className="text-sm text-ink/60">Print this on a tag, collar card, or sticker.</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-[220px_1fr] sm:items-center">
        <div className="rounded-lg border border-ink/10 bg-white p-3">
          {dataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={dataUrl} alt={`QR code for ${petName}`} className="h-auto w-full rounded" />
          ) : (
            <div className="grid aspect-square place-items-center text-sm font-semibold text-ink/50">Generating...</div>
          )}
        </div>
        <div className="space-y-3">
          <p className="break-all rounded-lg bg-mist px-3 py-3 text-sm font-medium text-ink/70">{publicUrl}</p>
          {dataUrl ? (
            <a className="btn-secondary w-full sm:w-auto" href={dataUrl} download={downloadName}>
              <Download size={18} aria-hidden />
              Download PNG
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
