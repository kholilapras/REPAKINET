import { formatRupiah } from "../utils/format";

export default function HasilRanking({ hasil, paketList, onReset, t }) {
  return (
    <section className="panel results-panel">
      <div className="section-heading">
        <div>
          <span className="step-label">03 / RESULT</span>
          <h2>{t.resultTitle}</h2>
          <p>{t.resultDescription}</p>
        </div>
        <span className="result-icon">✦</span>
      </div>

      <div className="row g-3">
        {hasil.map((item, index) => {
          const paket = paketList.find((data) => data.id === item.id);
          if (!paket) return null;
          return (
            <div className="col-12 col-md-6 col-xl-4" key={item.id}>
              <article className={`ranking-card ${index === 0 ? "winner-card" : ""}`}>
                <div className="ranking-topline">
                  <span className={`rank-number ${index === 0 ? "winner-rank" : ""}`}>#{index + 1}</span>
                  {index === 0 && <span className="winner-label">✦ {t.bestChoice}</span>}
                </div>
                <h3>{paket.keterangan || `${t.quota} ${paket.kuota} GB`}</h3>
                <div className="ranking-details">
                  <div><span>{t.quota}</span><strong>{paket.kuota} GB</strong></div>
                  <div><span>{t.price}</span><strong>Rp{formatRupiah(paket.harga)}</strong></div>
                  <div><span>{t.activePeriod}</span><strong>{paket.masaAktif} {t.days}</strong></div>
                </div>
                <div className="score-row">
                  <span>{t.score}</span>
                  <strong>{item.skor.toFixed(4)}</strong>
                </div>
                <div className="score-track"><span style={{ width: `${Math.max(0, Math.min(100, item.skor * 100))}%` }} /></div>
              </article>
            </div>
          );
        })}
      </div>

      <div className="results-footer">
        <span>{hasil.length} {t.packageCount}</span>
        <button type="button" className="btn-reset" onClick={onReset}>{t.reset} <span>↺</span></button>
      </div>
    </section>
  );
}