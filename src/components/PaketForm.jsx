import { useState } from "react";
import { formatInputRupiah } from "../utils/format";

const formAwal = { kuota: "", harga: "", masaAktif: "", keterangan: "" };

export default function PaketForm({ onTambah, onError, t }) {
  const [form, setForm] = useState(formAwal);

  function ubahField(event) {
    const { name, value } = event.target;
    setForm((data) => ({
      ...data,
      [name]: name === "harga" ? formatInputRupiah(value) : value,
    }));
  }

  function submitForm(event) {
    event.preventDefault();
    onError("");
    const kuota = Number(form.kuota);
    const harga = Number(form.harga.replace(/\./g, ""));
    const masaAktif = Number(form.masaAktif);

    if (
      !form.kuota.trim() || !form.harga.trim() || !form.masaAktif.trim() ||
      !Number.isFinite(kuota) || !Number.isFinite(harga) ||
      !Number.isFinite(masaAktif) || kuota <= 0 || harga <= 0 || masaAktif <= 0
    ) {
      onError(t.validationError);
      return;
    }

    onTambah({ kuota, harga, masaAktif, keterangan: form.keterangan.trim() });
    setForm(formAwal);
  }

  return (
    <form id="paket-form" onSubmit={submitForm}>
      <div className="row g-3">
        <div className="col-12 col-sm-6 col-lg-3">
          <label htmlFor="kuota" className="form-label">{t.quota} ({t.quotaUnit})</label>
          <input id="kuota" name="kuota" type="number" min="0" step="any" className="form-control modern-input" placeholder={t.quotaPlaceholder} value={form.kuota} onChange={ubahField} />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <label htmlFor="harga" className="form-label">{t.price} (Rp)</label>
          <input id="harga" name="harga" type="text" inputMode="numeric" className="form-control modern-input" placeholder={t.pricePlaceholder} value={form.harga} onChange={ubahField} />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <label htmlFor="masaAktif" className="form-label">{t.activePeriod} ({t.days})</label>
          <input id="masaAktif" name="masaAktif" type="number" min="0" step="any" className="form-control modern-input" placeholder={t.periodPlaceholder} value={form.masaAktif} onChange={ubahField} />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <label htmlFor="keterangan" className="form-label">{t.note} <span className="optional-label">({t.optional})</span></label>
          <input id="keterangan" name="keterangan" type="text" className="form-control modern-input" placeholder={t.notePlaceholder} value={form.keterangan} onChange={ubahField} />
        </div>
      </div>
    </form>
  );
}