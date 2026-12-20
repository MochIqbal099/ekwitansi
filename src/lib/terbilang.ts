const SATUAN = [
  "",
  "satu",
  "dua",
  "tiga",
  "empat",
  "lima",
  "enam",
  "tujuh",
  "delapan",
  "sembilan",
  "sepuluh",
  "sebelas",
];

function toWords(n: number): string {
  if (n < 12) return SATUAN[n];
  if (n < 20) return `${toWords(n - 10)} belas`;
  if (n < 100) {
    const sisa = n % 10;
    return `${toWords(Math.floor(n / 10))} puluh${sisa ? " " + toWords(sisa) : ""}`;
  }
  if (n < 200) return `seratus${n % 100 ? " " + toWords(n - 100) : ""}`;
  if (n < 1000) {
    const sisa = n % 100;
    return `${toWords(Math.floor(n / 100))} ratus${sisa ? " " + toWords(sisa) : ""}`;
  }
  if (n < 2000) return `seribu${n % 1000 ? " " + toWords(n - 1000) : ""}`;
  if (n < 1_000_000) {
    const sisa = n % 1000;
    return `${toWords(Math.floor(n / 1000))} ribu${sisa ? " " + toWords(sisa) : ""}`;
  }
  if (n < 1_000_000_000) {
    const sisa = n % 1_000_000;
    return `${toWords(Math.floor(n / 1_000_000))} juta${sisa ? " " + toWords(sisa) : ""}`;
  }
  if (n < 1_000_000_000_000) {
    const sisa = n % 1_000_000_000;
    return `${toWords(Math.floor(n / 1_000_000_000))} milyar${sisa ? " " + toWords(sisa) : ""}`;
  }
  const sisa = n % 1_000_000_000_000;
  return `${toWords(Math.floor(n / 1_000_000_000_000))} triliun${sisa ? " " + toWords(sisa) : ""}`;
}

export function terbilangRupiah(n: number): string {
  const value = Math.floor(Math.abs(n));
  if (value === 0) return "Nol rupiah";
  const words = toWords(value).replace(/\s+/g, " ").trim();
  const cap = words.charAt(0).toUpperCase() + words.slice(1);
  return `${cap} rupiah`;
}

export function formatRupiah(n: number): string {
  const value = Math.floor(Math.abs(n));
  return "Rp " + value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Format angka sesuai sistem resmi: 2,011,248.00 */
export function formatRupiahSistem(n: number): string {
  const value = Math.floor(Math.abs(n));
  const parts = value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${parts}.00`;
}

/** "Mojokerto, 20 NOVEMBER 2026" */
export function formatTanggalKwitansi(dateStr: string): string {
  const base = formatTanggalIndo(dateStr);
  return base.replace(/, ([^,]*)$/, (_, monthYear: string) => `, ${monthYear.toUpperCase()}`);
}

export function formatTanggalIndo(dateStr: string): string {
  if (!dateStr) return "Mojokerto, - - -";
  const d = new Date(dateStr + "T00:00:00");
  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  const day = d.getDate();
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  return `Mojokerto, ${day} ${month} ${year}`;
}
