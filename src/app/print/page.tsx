"use client";

import { useEffect, useState } from "react";
import Receipt from "@/components/Receipt";
import { PrintIcon, VerifiedIcon } from "@/components/Icons";
import { EMPTY_KWITANSI, STORAGE_KEY, type KwitansiData } from "@/lib/types";

function todayISO() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function PrintPage() {
  const [data, setData] = useState<KwitansiData>(EMPTY_KWITANSI);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stored = EMPTY_KWITANSI;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) stored = { ...EMPTY_KWITANSI, ...(JSON.parse(raw) as Partial<KwitansiData>) };
    } catch {
      /* abaikan */
    }
    setData({ ...stored, tanggal: stored.tanggal || todayISO() });
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(() => window.print(), 400);
    return () => window.clearTimeout(id);
  }, [ready]);

  const secondaryButton =
    "inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer";
  const primaryButton =
    "inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-[8px] bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer";

  return (
    <div className="app-shell flex min-h-screen flex-col items-center gap-gutter-lg bg-surface p-gutter-md text-on-surface md:p-gutter-xl">
      <header className="no-print flex w-full max-w-4xl flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-lg py-gutter-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-gutter-md">
          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs rounded-full bg-secondary-container px-gutter-md py-gutter-xs text-on-secondary-container"
          >
            <VerifiedIcon className="text-label-md" />
            <span data-design-text-token="label-md" className="font-label text-label-md">
              LUNAS • TERVERIFIKASI
            </span>
          </span>
          <div>
            <h1 data-design-text-token="headline-md" className="font-headline text-headline-md">
              Halaman Cetak Kwitansi
            </h1>
            <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant">
              A4 Potret · Lebar & tinggi mengikuti isi/preview. Dialog cetak akan muncul otomatis.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <a href="/" className={secondaryButton}>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">Kembali</span>
          </a>
          <button type="button" onClick={() => window.print()} className={primaryButton}>
            <PrintIcon className="text-title-md" />
            <span data-design-text-token="label-lg" className="font-label text-label-lg">Cetak Ulang</span>
          </button>
        </div>
      </header>

      {ready && <Receipt data={data} />}
    </div>
  );
}
