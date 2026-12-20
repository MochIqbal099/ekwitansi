import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import {
  formatRupiahSistem,
  formatTanggalKwitansi,
  terbilangRupiah,
} from "@/lib/terbilang";
import { SUDAH_TERIMA_DARI, type KwitansiData } from "@/lib/types";

export type PaperSize = "compact" | "a4" | "a5";

type Props = {
  data: KwitansiData;
  paper?: PaperSize;
};

export default function Receipt({ data, paper = "compact" }: Props) {
  const nominal = data.nilai > 0 ? data.nilai : 0;
  const terbilang = nominal > 0 ? terbilangRupiah(nominal).toUpperCase() : "-";
  const tanggal = formatTanggalKwitansi(data.tanggal);

  const qrValue = data.namaKasir.trim();

  return (
    <div className="receipt-frame" data-paper={paper}>
      {/*
        Kwitansi adalah dokumen berukuran tetap, bukan halaman responsif.
        Semua prefix sm:/md: dihapus supaya layout saat dicetak
        (lebar viewport = lebar area kertas) sama persis dengan preview.
      */}
      <article
        data-component-id="card-elevated"
        data-component-type="card"
        data-component-variant="elevated"
        className="receipt-sheet receipt-sheet--contain bg-surface-container-lowest text-on-surface border border-outline-variant rounded-md shadow-md overflow-hidden grid grid-cols-[64px_1fr]"
      >
        {/* Pita vertikal KWITANSI di sisi kiri */}
        <aside className="bg-primary text-on-primary flex items-center justify-center py-gutter-lg px-gutter-md">
          <span
            data-design-text-token="display-lg"
            className="kwitansi-vertical inline-block font-display text-display-lg tracking-widest select-none"
          >
            KWITANSI
          </span>
        </aside>

        {/* Isi kwitansi */}
        <div className="receipt-body flex w-full flex-col gap-gutter-sm px-gutter-md py-gutter-sm">
          {/* Kop surat */}
          <header className="relative flex items-center justify-center pb-gutter-md border-b-2 border-primary">
            <Image
              src="/logo.png"
              alt="Logo Resmi Rumah Sakit Islam Arofah"
              width={50}
              height={50}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 object-contain rounded-full border border-outline-variant bg-surface-container-lowest shrink-0"
              priority
            />
            <div className="flex flex-col items-center text-center gap-gutter-xs pt-3 px-16">
              <h5
                data-design-text-token="title-md"
                className="font-display text-title-md leading-none text-primary"
              >
                RUMAH SAKIT ISLAM AROFAH
              </h5>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-on-surface-variant"
              >
                Jln. Gajah Mada No. 1 Telp (0321) 596900 Kec. Mojosari Kab. Mojokerto
              </p>
            </div>
          </header>

          {/* Rincian pembayaran */}
          <section aria-label="Rincian Pembayaran" className="grid grid-cols-1 gap-gutter-xs">
            <div className="grid grid-cols-[170px_1fr] gap-gutter-md items-baseline py-[2px] border-b border-surface-container-high">
              <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface-variant">
                Nomor Kwitansi
              </span>
              <div className="flex items-baseline gap-gutter-sm">
                <span data-design-text-token="body-lg" className="font-body text-body-lg text-on-surface-variant">
                  :
                </span>
                <span data-design-text-token="mono-md" className="font-mono text-mono-md text-primary tabular-nums">
                  {data.nomor || "\u00A0"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-[170px_1fr] gap-gutter-md items-baseline py-[2px] border-b border-surface-container-high">
              <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface-variant">
                Sudah Terima Dari
              </span>
              <div className="flex items-baseline gap-gutter-sm">
                <span data-design-text-token="body-lg" className="font-body text-body-lg text-on-surface-variant">
                  :
                </span>
                <span data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">
                  {SUDAH_TERIMA_DARI}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-[170px_1fr] gap-gutter-md items-baseline py-[2px] border-b border-surface-container-high">
              <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface-variant">
                Terbilang
              </span>
              <div className="flex items-baseline gap-gutter-sm">
                <span data-design-text-token="body-lg" className="font-body text-body-lg text-on-surface-variant">
                  :
                </span>
                <div className="w-full bg-surface-container-low border border-outline-variant rounded-[8px] px-gutter-md py-[2px]">
                  <p data-design-text-token="title-md" className="font-title text-title-md text-primary italic text-pretty">
                    {terbilang}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-[170px_1fr] gap-gutter-md items-baseline py-[2px] border-b border-surface-container-high">
              <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface-variant">
                Untuk Pembayaran
              </span>
              <div className="flex items-baseline gap-gutter-sm">
                <span data-design-text-token="body-lg" className="font-body text-body-lg text-on-surface-variant">
                  :
                </span>
                <span data-design-text-token="title-md" className="font-title text-title-md text-on-surface">
                  {data.untukPembayaran || "\u00A0"}
                </span>
              </div>
            </div>
          </section>

          {/* Nominal & QR pengesahan */}
          <section aria-label="Nominal dan Pengesahan" className="grid grid-cols-[1fr_auto] gap-gutter-lg items-center pt-[2px]">
            <div className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant uppercase tracking-wider">
                Jumlah Pembayaran
              </span>
              <div
                data-component-id="card-filled"
                data-component-type="card"
                data-component-variant="filled"
                className="bg-surface-container-high border border-outline-variant rounded-[8px] px-gutter-lg py-gutter-xs flex items-center justify-between gap-gutter-md w-full max-w-sm"
              >
                <span data-design-text-token="headline-md" className="font-headline text-headline-md text-primary shrink-0">
                  Rp
                </span>
                <span data-design-text-token="headline-lg" className="font-mono text-headline-lg text-on-surface tabular-nums min-w-0">
                  {formatRupiahSistem(nominal)}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-gutter-xs text-center">
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                {tanggal}
              </p>

              <div className="flex flex-col items-center gap-gutter-md">
                <div className="p-gutter-xs bg-surface-container-lowest border border-outline-variant rounded-[8px] inline-flex items-center justify-center">
                  <QRCodeSVG
                    value={qrValue || " "}
                    size={50}
                    level="M"
                    includeMargin={false}
                    bgColor="#ffffff"
                    fgColor="#191C19"
                    role="img"
                    aria-label={`QR Code Verifikasi E-Kwitansi ${data.nomor.trim()}`}
                  />
                </div>
                <span data-design-text-token="title-md" className="font-title text-title-md text-on-surface tracking-wide">
                  {data.namaKasir.trim() || "\u00A0"}
                </span>
              </div>
            </div>
          </section>

          {/* Catatan keaslian dokumen */}
          <footer className="pt-gutter-xs border-t border-surface-container-high flex flex-row items-center justify-between gap-gutter-xs">
            <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant">
              Dokumen ini diterbitkan secara elektronik dan sah tanpa tanda tangan basah.
            </p>
            <span data-design-text-token="label-md" className="font-label text-label-md text-primary shrink-0">
              RSI Arofah Mojosari
            </span>
          </footer>
        </div>
      </article>
    </div>
  );
}