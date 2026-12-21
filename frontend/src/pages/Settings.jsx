import { Palette, Moon, Sun, CheckCircle2, RotateCcw } from "lucide-react";

const themes = [
  { id: "violet", name: "Midnight Violet", color: "#a36bff" },
  { id: "blue", name: "Ocean Blue", color: "#399cf0" },
  { id: "emerald", name: "Emerald", color: "#37c995" },
  { id: "rose", name: "Rose", color: "#ed6ba9" }
];

function SettingsPage({ theme, setTheme, mode, setMode }) {
  const resetSettings = () => {
    setTheme("violet");
    setMode("dark");
    localStorage.setItem("jobtrack-theme", "violet");
    localStorage.setItem("jobtrack-mode", "dark");
  };

  return (
    <div className="page-content">
      <div className="section-title">
        <h2>Workspace settings</h2>
        <p>Personalise the appearance of your JobTrack workspace.</p>
      </div>

      <section className="content-card settings-page-card">
        <div className="card-heading">
          <div>
            <h2><Palette size={19} style={{ verticalAlign: "middle", marginRight: 8 }} />Colour theme</h2>
            <p>Choose your preferred accent colour.</p>
          </div>
        </div>

        <div className="settings-theme-grid">
          {themes.map(item => (
            <button
              key={item.id}
              className={`theme-option ${theme === item.id ? "selected" : ""}`}
              onClick={() => setTheme(item.id)}
            >
              <span className="theme-swatch" style={{ background: item.color }} />
              {item.name}
              {theme === item.id && <CheckCircle2 size={16} />}
            </button>
          ))}
        </div>
      </section>

      <section className="content-card settings-page-card">
        <div className="card-heading">
          <div>
            <h2>Appearance mode</h2>
            <p>Switch between dark and light appearance.</p>
          </div>
        </div>

        <div className="mode-options">
          <button
            className={mode === "dark" ? "mode-active" : ""}
            onClick={() => setMode("dark")}
          >
            <Moon size={17} /> Dark mode
          </button>
          <button
            className={mode === "light" ? "mode-active" : ""}
            onClick={() => setMode("light")}
          >
            <Sun size={17} /> Light mode
          </button>
        </div>
      </section>

      <section className="content-card settings-page-card">
        <h2>Reset preferences</h2>
        <p>Restore the default violet theme and dark mode.</p>
        <button className="secondary-btn" onClick={resetSettings}>
          <RotateCcw size={16} /> Reset settings
        </button>
      </section>
    </div>
  );
}

export default SettingsPage;
