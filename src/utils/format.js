export function formatRupiah(angka) {
  return Number(angka).toLocaleString("id-ID");
}

export function formatInputRupiah(value) {
  const angka = String(value).replace(/\D/g, "");
  return angka.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}