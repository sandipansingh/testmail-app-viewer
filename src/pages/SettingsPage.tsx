import { SettingsForm } from "../components/SettingsForm";

interface SettingsPageProps {
  onSave?: () => void;
}

export const SettingsPage = ({ onSave }: SettingsPageProps) => {
  return (
    <div className="page">
      <div className="container">
        <SettingsForm onSave={onSave} />
      </div>
    </div>
  );
};
