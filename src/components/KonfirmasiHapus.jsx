export default function KonfirmasiHapus({ terbuka, onBatal, onKonfirmasi, t }) {
  if (!terbuka) return null;

  return (
    <div className="modal-backdrop-custom" role="presentation" onMouseDown={onBatal}>
      <div className="confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="modalHapusLabel" onMouseDown={(event) => event.stopPropagation()}>
        <div className="confirm-icon">!</div>
        <h2 id="modalHapusLabel">{t.confirmTitle}</h2>
        <p>{t.confirmDescription}</p>
        <div className="confirm-actions">
          <button type="button" className="btn-cancel" onClick={onBatal}>{t.cancel}</button>
          <button type="button" className="btn-confirm-delete" onClick={onKonfirmasi}>{t.confirmDelete}</button>
        </div>
      </div>
    </div>
  );
}