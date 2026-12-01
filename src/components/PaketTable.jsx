import { formatRupiah } from "../utils/format";

export default function PaketTable({ paketList, onHapus, t }) {
  if (paketList.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">▤</div>
        <h3>{t.emptyTitle}</h3>
        <p>{t.emptyDescription}</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table modern-table align-middle">
        <thead>
          <tr>
            <th>{t.quota}</th>
            <th>{t.price}</th>
            <th>{t.activePeriod}</th>
            <th>{t.note}</th>
            <th className="text-end">{t.action}</th>
          </tr>
        </thead>
        <tbody>
          {paketList.map((paket, index) => (
            <tr key={paket.id}>
              <td><span className="data-main">{paket.kuota} GB</span></td>
              <td><span className="data-main">Rp{formatRupiah(paket.harga)}</span></td>
              <td>{paket.masaAktif} {t.days}</td>
              <td>{paket.keterangan || <span className="muted-text">{t.noNote}</span>}</td>
              <td className="text-end">
                <button type="button" className="delete-button" onClick={() => onHapus(paket.id)} aria-label={`${t.delete} ${paket.kuota} GB`}>
                  <span aria-hidden="true">⌫</span> {t.delete}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}