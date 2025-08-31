import { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  User,
  Tag,
  Mail,
  FileText,
  Code,
} from "lucide-react";
import type { Email } from "../types/email";
import { sanitizeHtml } from "../utils/sanitize";

interface EmailViewerProps {
  email: Email;
  onBack: () => void;
}

export const EmailViewer = ({ email, onBack }: EmailViewerProps) => {
  const [viewMode, setViewMode] = useState<"html" | "text">("html");

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZoneName: "short",
      });
    } catch {
      return dateString;
    }
  };

  const renderContent = () => {
    if (viewMode === "html" && email.html) {
      const sanitizedHtml = sanitizeHtml(email.html);
      return (
        <div
          className="email-html-content"
          dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
        />
      );
    }

    if (email.text) {
      return (
        <div className="email-text-content">
          <pre>{email.text}</pre>
        </div>
      );
    }

    return (
      <div className="email-no-content">
        <p>No content available for this email.</p>
      </div>
    );
  };

  const hasHtml = Boolean(email.html);
  const hasText = Boolean(email.text);

  return (
    <div className="email-viewer">
      <div className="email-viewer-header">
        <button onClick={onBack} className="back-button">
          <ArrowLeft size={16} />
          Back to Emails
        </button>

        {hasHtml && hasText && (
          <div className="view-mode-toggle">
            <button
              onClick={() => setViewMode("html")}
              className={viewMode === "html" ? "active" : ""}
            >
              <Code size={16} />
              HTML
            </button>
            <button
              onClick={() => setViewMode("text")}
              className={viewMode === "text" ? "active" : ""}
            >
              <FileText size={16} />
              Text
            </button>
          </div>
        )}
      </div>

      <div className="email-details">
        <div className="email-subject-header">
          <Mail size={20} />
          <h1>{email.subject || "No Subject"}</h1>
        </div>

        <div className="email-metadata">
          <div className="metadata-row">
            <div className="metadata-item">
              <User size={16} />
              <div>
                <strong>From:</strong> {email.from}
              </div>
            </div>
            <div className="metadata-item">
              <Mail size={16} />
              <div>
                <strong>To:</strong> {email.to}
              </div>
            </div>
          </div>

          <div className="metadata-row">
            <div className="metadata-item">
              <Calendar size={16} />
              <div>
                <strong>Date:</strong> {formatDate(email.date)}
              </div>
            </div>
            {email.tag && (
              <div className="metadata-item">
                <Tag size={16} />
                <div>
                  <strong>Tag:</strong> {email.tag}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="email-content-wrapper">
        <div className="email-content">{renderContent()}</div>
      </div>
    </div>
  );
};
