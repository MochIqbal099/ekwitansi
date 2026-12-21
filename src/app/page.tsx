"use client";

import { useEffect, useMemo, useState } from "react";
import Receipt from "@/components/Receipt";
import { CopyIcon, PrintIcon, VerifiedIcon } from "@/components/Icons";
import { formatTanggalKwitansi, formatRupiahSistem, terbilangRupiah } from "@/lib/terbilang";
import { EMPTY_KWITANSI, STORAGE_KEY, type KwitansiData } from "@/lib/types";

const OPSI_PEMBAYARAN = [
  "Perawatan dan pengobatan peserta (BPJS Ketenagakerjaan) yang dirawat di RS Islam Arofah Mojosari",
];

function todayISO() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function loadData(): KwitansiData {
  if (typeof window === "undefined") return EMPTY_KWITANSI;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_KWITANSI;
    return { ...EMPTY_KWITANSI, ...(JSON.parse(raw) as Partial<KwitansiData>) };
  } catch {
    return EMPTY_KWITANSI;
  }
}

export default function Home() {
  const [data, setData] = useState<KwitansiData>(EMPTY_KWITANSI);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const stored = loadData();
    setData({ ...stored, tanggal: todayISO() });
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* localStorage bisa diblokir; cetak tetap berfungsi */
    }
  }, [data, loaded]);

  const setField = <K extends keyof KwitansiData>(key: K, value: KwitansiData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const terbilang = useMemo(
    () => (data.nilai > 0 ? terbilangRupiah(data.nilai).toUpperCase() : "-"),
    [data.nilai],
  );

  const tanggalText = useMemo(() => formatTanggalKwitansi(data.tanggal), [data.tanggal]);

  const handleCopy = async () => {
    if (!data.nomor) return;
    try {
      await navigator.clipboard.writeText(data.nomor);
    } catch {
      /* clipboard bisa diblokir */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const secondaryButton =
    "inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer";
  const primaryButton =
    "inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-[8px] bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer";
  const inputBase =
    "rounded-[8px] border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm outline-none focus:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <div className="app-shell min-h-screen flex flex-col items-center gap-gutter-lg bg-surface p-gutter-md text-on-surface md:p-gutter-xl print:min-h-0 print:block print:bg-white print:p-0">
      <style>{`
    @page { size: A4 landscape; margin: 8mm; }
    @media print {
      html, body { background: #fff !important; margin: 0; padding: 0; }
      .no-print { display: none !important; }
    }
  `}</style>
      {/* Utility Bar (Hidden on Print) */}
      <header className="no-print flex w-full max-w-6xl flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-lg py-gutter-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-gutter-md">
          <span
            data-component-id="badge-success"
            data-component-type="badge"
            data-component-variant="success"
            role="status"
            className="inline-flex items-center gap-gutter-xs rounded-full bg-secondary-container px-gutter-md py-gutter-xs text-on-secondary-container"
          >
            <VerifiedIcon className="text-label-md" />
            <span data-design-text-token="label-md" className="font-label text-label-md">
              LUNAS • TERVERIFIKASI
            </span>
          </span>
          <span
            data-design-text-token="mono-md"
            className="font-mono text-mono-md tabular-nums text-on-surface-variant"
          >
            {data.nomor || "RCPT Di E-HOS"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            id="copy-btn"
            type="button"
            onClick={handleCopy}
            data-component-id="button-secondary"
            data-component-type="button"
            data-component-variant="secondary"
            className={secondaryButton}
          >
            <CopyIcon className="text-title-md" />
            <span id="copy-label" data-design-text-token="label-lg" className="font-label text-label-lg">
              {copied ? "Nomor Tersalin" : "Salin Nomor"}
            </span>
          </button>
          <button
            id="print-btn"
            type="button"
            onClick={() => window.print()}
            data-component-id="button-with-icon"
            data-component-type="button"
            data-component-variant="with-icon"
            className={primaryButton}
          >
            <PrintIcon className="text-title-md" />
            <span data-design-text-token="label-lg" className="font-label text-label-lg">
              Cetak Kwitansi
            </span>
          </button>
        </div>
      </header>

      <main className="grid w-full max-w-7xl flex-1 gap-gutter-lg lg:grid-cols-[380px_1fr] print:block print:max-w-none print:w-full">
        {/* Form */}
        <section className="no-print h-fit rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg shadow-sm">
          <h1 data-design-text-token="headline-md" className="font-headline text-headline-md">
            Data Kwitansi
          </h1>
          <p data-design-text-token="body-md" className="mt-1 font-body text-body-md text-on-surface-variant">
            Isi nomor, untuk pembayaran, nilai, dan nama kasir. Terbilang dan tanggal dibuat otomatis.
          </p>

          <div className="mt-gutter-lg flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                Nomor Kwitansi
              </span>
              <input
                type="text"
                value={data.nomor}
                onChange={(e) => setField("nomor", e.target.value)}
                placeholder="RCPT COB Di E-HOS..."
                className={`${inputBase} font-mono text-mono-md`}
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                Untuk Pembayaran
              </span>
              <input
                type="text"
                value={data.untukPembayaran}
                onChange={(e) => setField("untukPembayaran", e.target.value)}
                placeholder="Pilih opsi atau ketik keterangan..."
                list="opsi-pembayaran"
                className={`${inputBase} font-title text-title-md`}
              />
              <datalist id="opsi-pembayaran">
                {OPSI_PEMBAYARAN.map((opsi) => (
                  <option key={opsi} value={opsi} />
                ))}
              </datalist>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                Nilai (Rp)
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={data.nilai ? data.nilai.toLocaleString("id-ID") : ""}
                onChange={(e) => setField("nilai", parseInt(e.target.value.replace(/\D/g, ""), 10) || 0)}
                placeholder="Nominal..."
                className={`${inputBase} font-mono text-mono-md`}
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                Nama Kasir
              </span>
              <input
                type="text"
                value={data.namaKasir}
                onChange={(e) => setField("namaKasir", e.target.value)}
                placeholder="Nama Kasir..."
                className={`${inputBase} font-title text-title-md`}
              />
            </label>
          </div>

          <div className="mt-gutter-md rounded-[8px] border border-outline-variant bg-surface-container-low p-gutter-md font-body text-body-md leading-5 text-on-surface-variant">
            <div><span className="font-bold">Tanggal:</span> {tanggalText}</div>
            <div className="mt-1"><span className="font-bold">Terbilang:</span> {terbilang}</div>
            <div className="mt-1"><span className="font-bold">Jumlah:</span> Rp {formatRupiahSistem(data.nilai)}</div>
          </div>
        </section>

        {/* Preview */}
        <section className="print-stage flex flex-col gap-gutter-md print:gap-0">
          <div className="no-print flex flex-wrap items-center justify-between gap-gutter-md">
            <div>
              <h2 data-design-text-token="headline-md" className="font-headline text-headline-md">
                Pratinjau Cetak Kwitansi
              </h2>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant">
                Tampilan ini yang akan dicetak: lebar mengikuti preview, tinggi mengikuti isi.
              </p>
            </div>

          </div>

          <div className="flex justify-center w-full print:block">
            <Receipt data={data} />
          </div>

          <div className="no-print flex flex-wrap items-center justify-center gap-gutter-md">
            <p data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">
              Halaman 1 dari 1 · Kertas A4 Potret (210 × 297 mm) · Lebar & tinggi mengikuti isi/preview · Skala 100%
            </p>
            <a
              href="/print"
              data-design-text-token="label-md"
              className="font-label text-label-md text-primary underline decoration-outline-variant underline-offset-2 hover:decoration-primary"
            >
              Buka halaman cetak (fallback)
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
