import { useState, useEffect } from "react";
import { RefreshCw, AlertCircle, Mail, Settings } from "lucide-react";
import { EmailCard } from "./EmailCard";
import { Filters } from "./Filters";
import { EmailViewer } from "./EmailViewer";
import { fetchEmails } from "../utils/api";
import { getApiKey, getNamespace } from "../utils/storage";
import type { Email, FilterOptions } from "../types/email";

interface EmailListProps {
  onOpenSettings: () => void;
}

export const EmailList = ({ onOpenSettings }: EmailListProps) => {
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [paginationInfo, setPaginationInfo] = useState({
    count: 0,
    limit: 12,
    offset: 0,
    hasMore: false,
  });
  const [filters, setFilters] = useState<FilterOptions>({
    limit: 12,
    offset: 0,
  });

  const apiKey = getApiKey();
  const namespace = getNamespace();
  const hasCredentials = apiKey && namespace;

  const loadEmails = async (isLoadMore = false) => {
    if (!hasCredentials) return;

    if (isLoadMore) {
      setLoadingMore(true);
    } else {
      setLoading(true);
      setEmails([]); // Clear emails when not loading more
    }
    setError(null);

    try {
      const currentFilters = isLoadMore
        ? { ...filters, offset: paginationInfo.offset + paginationInfo.limit }
        : { ...filters, offset: 0 };

      const response = await fetchEmails(apiKey, namespace, currentFilters);

      if (isLoadMore) {
        setEmails((prevEmails) => [...prevEmails, ...(response.emails || [])]);
      } else {
        setEmails(response.emails || []);
      }

      // Update pagination info
      setPaginationInfo({
        count: response.count || 0,
        limit: response.limit || 12,
        offset: isLoadMore ? paginationInfo.offset + paginationInfo.limit : 0,
        hasMore:
          (response.count || 0) >
          (isLoadMore ? paginationInfo.offset + paginationInfo.limit : 0) +
            (response.emails?.length || 0),
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load emails";
      setError(message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const handleLoadMore = () => {
    loadEmails(true);
  };

  const handleFiltersChange = (newFilters: FilterOptions) => {
    setFilters({ ...newFilters, limit: 12, offset: 0 });
    setPaginationInfo((prev) => ({ ...prev, offset: 0 }));
  };

  useEffect(() => {
    if (hasCredentials) {
      loadEmails(false);
    }
  }, [hasCredentials, filters]);

  const handleRefresh = () => {
    loadEmails(false);
  };

  const handleRetry = () => {
    loadEmails(false);
  };

  const getAvailableTags = () => {
    const tags = emails
      .map((email) => email.tag)
      .filter((tag): tag is string => Boolean(tag))
      .filter((tag, index, array) => array.indexOf(tag) === index)
      .sort();
    return tags;
  };

  if (selectedEmail) {
    return (
      <EmailViewer
        email={selectedEmail}
        onBack={() => setSelectedEmail(null)}
      />
    );
  }

  if (!hasCredentials) {
    return (
      <div className="email-list-empty">
        <div className="empty-state">
          <Settings size={48} />
          <h2>Settings Required</h2>
          <p>Please configure your API key and namespace to view emails.</p>
          <button onClick={onOpenSettings} className="primary-button">
            Open Settings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="email-list">
      <div className="email-list-header">
        <div className="header-title">
          <Mail size={24} />
          <h1>Emails</h1>
          <span className="email-count">
            {emails.length} {emails.length === 1 ? "email" : "emails"}
          </span>
        </div>
        <button
          onClick={handleRefresh}
          disabled={loading}
          className="refresh-button"
          aria-label="Refresh emails"
        >
          <RefreshCw size={16} className={loading ? "spinning" : ""} />
        </button>
      </div>

      <Filters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        availableTags={getAvailableTags()}
      />

      {error && (
        <div className="error-message">
          <AlertCircle size={16} />
          <span>{error}</span>
          <button onClick={handleRetry} className="retry-button">
            Retry
          </button>
        </div>
      )}

      {loading && !loadingMore && (
        <div className="loading-state">
          <RefreshCw size={24} className="spinning" />
          <p>Loading emails...</p>
        </div>
      )}

      {!loading && !error && emails.length === 0 && (
        <div className="empty-state">
          <Mail size={48} />
          <h2>No Emails Found</h2>
          <p>
            {filters.searchQuery || filters.tag
              ? "No emails match your current filters."
              : "No emails in your namespace yet."}
          </p>
          {(filters.searchQuery || filters.tag) && (
            <button
              onClick={() => handleFiltersChange({})}
              className="clear-filters-button"
            >
              Clear Filters
            </button>
          )}
        </div>
      )}

      {emails.length > 0 && (
        <>
          <div className="emails-grid">
            {emails.map((email) => (
              <EmailCard
                key={email.id}
                email={email}
                onClick={() => setSelectedEmail(email)}
              />
            ))}
          </div>

          {/* Load More Button */}
          {paginationInfo.hasMore && (
            <div className="load-more-container">
              <button
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="load-more-button"
              >
                {loadingMore ? (
                  <>
                    <RefreshCw size={16} className="spinning" />
                    Loading more emails...
                  </>
                ) : (
                  <>
                    Load More ({paginationInfo.count - emails.length} remaining)
                  </>
                )}
              </button>
            </div>
          )}

          {/* Show total count info */}
          <div className="pagination-info">
            <p>
              Showing {emails.length} of {paginationInfo.count} emails
            </p>
          </div>
        </>
      )}
    </div>
  );
};
