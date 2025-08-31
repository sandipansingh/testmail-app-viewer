import { useState, useEffect } from "react";
import { Save, Eye, EyeOff } from "lucide-react";
import { getStoredSettings, saveSettings } from "../utils/storage";

interface SettingsFormProps {
  onSave?: () => void;
}

export const SettingsForm = ({ onSave }: SettingsFormProps) => {
  const [apiKey, setApiKey] = useState("");
  const [namespace, setNamespace] = useState("");
  const [showApiKey, setShowApiKey] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const settings = getStoredSettings();
    setApiKey(settings.apiKey || "");
    setNamespace(settings.namespace || "");
  }, []);

  useEffect(() => {
    setIsValid(apiKey.trim().length > 0 && namespace.trim().length > 0);
  }, [apiKey, namespace]);

  const handleSave = () => {
    if (!isValid) return;

    saveSettings({
      apiKey: apiKey.trim(),
      namespace: namespace.trim(),
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    onSave?.();
  };

  const isApiKeyValid = apiKey.trim().length > 0;
  const isNamespaceValid = namespace.trim().length > 0;

  return (
    <div className="settings-form">
      <h2>Settings</h2>
      <p className="settings-description">
        Configure your Testmail.app API credentials to view emails.
      </p>

      <div className="form-group">
        <label htmlFor="apiKey">API Key *</label>
        <div className="input-with-button">
          <input
            id="apiKey"
            type={showApiKey ? "text" : "password"}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter your Testmail.app API key"
            className={!isApiKeyValid && apiKey.length > 0 ? "invalid" : ""}
          />
          <button
            type="button"
            onClick={() => setShowApiKey(!showApiKey)}
            className="toggle-visibility"
            aria-label={showApiKey ? "Hide API key" : "Show API key"}
          >
            {showApiKey ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {!isApiKeyValid && apiKey.length > 0 && (
          <span className="error">API key is required</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="namespace">Namespace *</label>
        <input
          id="namespace"
          type="text"
          value={namespace}
          onChange={(e) => setNamespace(e.target.value)}
          placeholder="Enter your namespace"
          className={!isNamespaceValid && namespace.length > 0 ? "invalid" : ""}
        />
        {!isNamespaceValid && namespace.length > 0 && (
          <span className="error">Namespace is required</span>
        )}
      </div>

      <button
        onClick={handleSave}
        disabled={!isValid}
        className={`save-button ${saved ? "saved" : ""}`}
      >
        <Save size={16} />
        {saved ? "Saved!" : "Save Settings"}
      </button>

      <div className="settings-note">
        <p>
          <strong>Note:</strong> Your credentials are stored locally in your
          browser and never sent to any third-party services except Testmail.app
          API.
        </p>
        <p>
          Get your API key and create namespaces at{" "}
          <a
            href="https://testmail.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            testmail.app
          </a>
        </p>
      </div>
    </div>
  );
};
