import { useEffect, useState } from "react";
import PaketForm from "./components/PaketForm";
import PaketTable from "./components/PaketTable";
import HasilRanking from "./components/HasilRanking";
import KonfirmasiHapus from "./components/KonfirmasiHapus";
import { hitungTopsis } from "./utils/topsis";
import translations from "./utils/translations";

export default function App() {
  const [paketList, setPaketList] = useState([]);
  const [hasil, setHasil] = useState(null);
  const [notifikasi, setNotifikasi] = useState(null);
  const [indexHapus, setIndexHapus] = useState(null);
  const [language, setLanguage] = useState(() => localStorage.getItem("repakinet-language") || "id");
  const [theme, setTheme] = useState(() => localStorage.getItem("repakinet-theme") || "light");
  const t = translations[language];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("repakinet-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("repakinet-language", language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (!notifikasi) return undefined;
    const timer = window.setTimeout(() => setNotifikasi(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notifikasi]);

  function tampilkanNotifikasi(message, type = "error") {
    setNotifikasi({ message, type, id: Date.now() });
  }

  function tambahPaket(data) {
    setPaketList((daftar) => [...daftar, { ...data, id: crypto.randomUUID() }]);
    setHasil(null);
    setNotifikasi(null);
  }

  function hapusPaket() {
    if (indexHapus === null) return;
    setPaketList((daftar) => daftar.filter((paket) => paket.id !== indexHapus));
    setIndexHapus(null);
    setHasil(null);
  }

  function prosesTopsis() {
    if (paketList.length === 0) {
      tampilkanNotifikasi(t.emptyError, "error");
      return;
    }
    setHasil(hitungTopsis(paketList));
    requestAnimationFrame(() => {
      document.getElementById("hasil-rekomendasi")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function resetSemua() {
    setPaketList([]);
    setHasil(null);
    setIndexHapus(null);
  }

  return (
    <main className="app-shell">
      <div className="container app-container">
        <nav className="topbar">
          <a className="brand-lockup" href="#" aria-label="REPAKINET home">
            <span className="brand-mark">Q</span>
            <span className="brand-name">QuotaPick</span>
          </a>
          <div className="topbar-actions">
            <div className="language-switch" aria-label={t.language}>
              <button type="button" className={language === "id" ? "active" : ""} onClick={() => setLanguage("id")}>ID</button>
              <button type="button" className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button>
            </div>
            <button className="icon-button" type="button"
              onClick={() => setTheme((current) => current === "light" ? "dark" : "light")}
              aria-label={theme === "light" ? t.themeDark : t.themeLight}
              title={theme === "light" ? t.themeDark : t.themeLight}>
              {theme === "light" ? "☾" : "☀"}
            </button>
          </div>
        </nav>

        <header className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</span>
            <h1>{t.intro}</h1>
            <p>{t.description}</p>
            <div className="hero-caption"><span>✦</span> {t.heroTagline}</div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-symbol">Q</div>
            <span className="floating-chip chip-one">4G</span>
            <span className="floating-chip chip-two">5G</span>
          </div>
        </header>

        {notifikasi && (
          <div key={notifikasi.id} className={`floating-toast toast-${notifikasi.type}`} role="status" aria-live="polite">
            <span className="toast-symbol">{notifikasi.type === "success" ? "✓" : "!"}</span>
            <span className="toast-message">{notifikasi.message}</span>
            <button type="button" onClick={() => setNotifikasi(null)} aria-label={t.close}>×</button>
            <span className="toast-progress" />
          </div>
        )}

        <section className="panel form-panel">
          <div className="section-heading">
            <div>
              <span className="step-label">INPUT</span>
              <h2>{t.inputTitle}</h2>
              <p>{t.inputDescription}</p>
            </div>
            <span className="heading-icon">＋</span>
          </div>
          <PaketForm onTambah={tambahPaket} onError={(message) => tampilkanNotifikasi(message, "error")} t={t} />
          <div className="form-actions">
            <button type="submit" form="paket-form" className="btn-primary-custom">
              <span>+</span> {t.addPackage}
            </button>
          </div>
        </section>

        <section className="panel list-panel">
          <div className="section-heading">
            <div>
              <span className="step-label">02 / DATA</span>
              <h2>{t.packageList}</h2>
              <p>{paketList.length} {t.packageCount}</p>
            </div>
            <span className="count-pill">{String(paketList.length).padStart(2, "0")}</span>
          </div>
          <PaketTable paketList={paketList} onHapus={setIndexHapus} t={t} />
          {paketList.length > 0 && (
            <div className="section-two-actions">
              <div className="ready-caption"><span className="ready-dot" />{t.readyToCompare}</div>
              <button type="button" className="btn-success-custom" onClick={prosesTopsis}>
                {t.calculate} <span>→</span>
              </button>
            </div>
          )}
        </section>

        {hasil && (
          <div id="hasil-rekomendasi">
            <HasilRanking hasil={hasil} paketList={paketList} onReset={resetSemua} t={t} />
          </div>
        )}

        <section className="criteria-strip">
          <div className="criteria-title">{t.criteriaTitle}</div>
          <div className="criteria-item"><span className="criteria-dot benefit" /><span>{t.quotaCriteria}</span><b>{t.benefit}</b></div>
          <div className="criteria-item"><span className="criteria-dot cost" /><span>{t.priceCriteria}</span><b>{t.cost}</b></div>
          <div className="criteria-item"><span className="criteria-dot benefit" /><span>{t.periodCriteria}</span><b>{t.benefit}</b></div>
        </section>

        <footer className="app-footer">
          <span>{t.footer}</span>
          <span>{t.dataNotice}</span>
        </footer>

        <KonfirmasiHapus terbuka={indexHapus !== null} onBatal={() => setIndexHapus(null)} onKonfirmasi={hapusPaket} t={t} />
      </div>
    </main>
  );
}