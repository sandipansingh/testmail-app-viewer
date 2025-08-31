import { useState } from "react";
import { Search, Filter } from "lucide-react";
import type { FilterOptions } from "../types/email";

interface FiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  availableTags: string[];
}

export const Filters = ({
  filters,
  onFiltersChange,
  availableTags,
}: FiltersProps) => {
  const [showFilters, setShowFilters] = useState(false);

  const handleSearchChange = (searchQuery: string) => {
    onFiltersChange({ ...filters, searchQuery });
  };

  const handleTagChange = (tag: string) => {
    onFiltersChange({ ...filters, tag: tag === "all" ? undefined : tag });
  };

  return (
    <div className="filters">
      <div className="search-bar">
        <div className="search-input">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search emails by subject, sender..."
            value={filters.searchQuery || ""}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
        {availableTags.length > 0 && (
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`filter-toggle ${showFilters ? "active" : ""}`}
            aria-label="Toggle filters"
          >
            <Filter size={16} />
          </button>
        )}
      </div>

      {showFilters && availableTags.length > 0 && (
        <div className="filter-options">
          <div className="filter-group">
            <label>Filter by tag:</label>
            <select
              value={filters.tag || "all"}
              onChange={(e) => handleTagChange(e.target.value)}
            >
              <option value="all">All emails</option>
              {availableTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
};
