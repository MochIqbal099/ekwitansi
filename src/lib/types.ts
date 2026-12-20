export type KwitansiData = {
  nomor: string;
  untukPembayaran: string;
  nilai: number;
  namaKasir: string;
  tanggal: string; // yyyy-mm-dd
};

/** Nama penerima kwitansi ditetapkan tetap (bukan field isian). */
export const SUDAH_TERIMA_DARI = "BPJS KETENAGAKERJAAN";

export const EMPTY_KWITANSI: KwitansiData = {
  nomor: "",
  untukPembayaran: "",
  nilai: 0,
  namaKasir: "",
  tanggal: "",
};

export const STORAGE_KEY = "rsi-arofah-kwitansi";
