const ATRIBUT = {
  kuota: { bobot: 1 / 3, jenis: "benefit" },
  harga: { bobot: 1 / 3, jenis: "cost" },
  masaAktif: { bobot: 1 / 3, jenis: "benefit" },
};

/**
 * Menghitung nilai preferensi TOPSIS dan mengurutkan paket dari skor tertinggi.
 * Kuota dan masa aktif merupakan kriteria benefit, sedangkan harga cost.
 */
export function hitungTopsis(paketList) {
  if (paketList.length === 0) return [];

  const kriteria = Object.keys(ATRIBUT);
  const penyebut = {};

  kriteria.forEach((key) => {
    penyebut[key] = Math.sqrt(
      paketList.reduce((total, paket) => total + paket[key] ** 2, 0)
    );
  });

  const matriksNormalisasiTerbobot = paketList.map((paket) => {
    const nilai = { id: paket.id };

    kriteria.forEach((key) => {
      nilai[key] =
        penyebut[key] === 0
          ? 0
          : (paket[key] / penyebut[key]) * ATRIBUT[key].bobot;
    });

    return nilai;
  });

  const solusiIdeal = {};
  const solusiAntiIdeal = {};

  kriteria.forEach((key) => {
    const nilaiKriteria = matriksNormalisasiTerbobot.map((item) => item[key]);

    solusiIdeal[key] =
      ATRIBUT[key].jenis === "benefit"
        ? Math.max(...nilaiKriteria)
        : Math.min(...nilaiKriteria);

    solusiAntiIdeal[key] =
      ATRIBUT[key].jenis === "benefit"
        ? Math.min(...nilaiKriteria)
        : Math.max(...nilaiKriteria);
  });

  const hasil = matriksNormalisasiTerbobot.map((item) => {
    const jarakIdeal = Math.sqrt(
      kriteria.reduce(
        (total, key) => total + (item[key] - solusiIdeal[key]) ** 2,
        0
      )
    );

    const jarakAntiIdeal = Math.sqrt(
      kriteria.reduce(
        (total, key) => total + (item[key] - solusiAntiIdeal[key]) ** 2,
        0
      )
    );

    const totalJarak = jarakIdeal + jarakAntiIdeal;
    const skor = totalJarak === 0 ? 0 : jarakAntiIdeal / totalJarak;

    return { id: item.id, skor };
  });

  return hasil.sort((a, b) => b.skor - a.skor);
}