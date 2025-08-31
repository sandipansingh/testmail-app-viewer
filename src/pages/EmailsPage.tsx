import { EmailList } from "../components/EmailList";

interface EmailsPageProps {
  onOpenSettings: () => void;
}

export const EmailsPage = ({ onOpenSettings }: EmailsPageProps) => {
  return (
    <div className="page">
      <div className="container">
        <EmailList onOpenSettings={onOpenSettings} />
      </div>
    </div>
  );
};
