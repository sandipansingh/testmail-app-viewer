import { useState } from "react";
import { Mail, Settings } from "lucide-react";
import { EmailsPage } from "./pages/EmailsPage";
import { SettingsPage } from "./pages/SettingsPage";
import { ThemeToggle } from "./components/ThemeToggle";
import { useTheme } from "./hooks/useTheme";
import "./App.css";

function App() {
  useTheme();
  const [currentPage, setCurrentPage] = useState<"emails" | "settings">(
    "emails"
  );

  const handleOpenSettings = () => {
    setCurrentPage("settings");
  };

  const handleSaveSettings = () => {
    setCurrentPage("emails");
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="app-title">
            <Mail size={24} />
            <h1>Testmail Viewer</h1>
          </div>

          <nav className="app-nav">
            <button
              onClick={() => setCurrentPage("emails")}
              className={currentPage === "emails" ? "active" : ""}
            >
              <Mail size={16} />
              Emails
            </button>
            <button
              onClick={() => setCurrentPage("settings")}
              className={currentPage === "settings" ? "active" : ""}
            >
              <Settings size={16} />
              Settings
            </button>
          </nav>

          <ThemeToggle />
        </div>
      </header>

      <main className="app-main">
        {currentPage === "emails" ? (
          <EmailsPage onOpenSettings={handleOpenSettings} />
        ) : (
          <SettingsPage onSave={handleSaveSettings} />
        )}
      </main>
    </div>
  );
}

export default App;
