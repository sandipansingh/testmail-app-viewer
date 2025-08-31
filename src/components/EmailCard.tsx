import { Mail, Calendar, Tag, User } from "lucide-react";
import type { Email } from "../types/email";

interface EmailCardProps {
  email: Email;
  onClick: () => void;
}

export const EmailCard = ({ email, onClick }: EmailCardProps) => {
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  const truncateText = (text: string, maxLength: number = 150) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const getEmailPreview = () => {
    if (email.text) {
      return truncateText(email.text.replace(/\n/g, " ").trim());
    }
    if (email.html) {
      const textContent = email.html
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      return truncateText(textContent);
    }
    return "No content preview available";
  };

  return (
    <div className="email-card" onClick={onClick} role="button" tabIndex={0}>
      <div className="email-header">
        <div className="email-subject">
          <Mail size={16} />
          <h3>{email.subject || "No Subject"}</h3>
        </div>
        {email.tag && (
          <div className="email-tag">
            <Tag size={12} />
            <span>{email.tag}</span>
          </div>
        )}
      </div>

      <div className="email-meta">
        <div className="email-from">
          <User size={14} />
          <span>{email.from}</span>
        </div>
        <div className="email-date">
          <Calendar size={14} />
          <span>{formatDate(email.date)}</span>
        </div>
      </div>

      <div className="email-preview">{getEmailPreview()}</div>

      <div className="email-to">
        <strong>To:</strong> {email.to}
      </div>
    </div>
  );
};
