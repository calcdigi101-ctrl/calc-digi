"use client";

import { useMemo, useState } from "react";
import {
  buildUniqueCalculators,
  filterDirectoryCalculators,
  formatShowingCount,
  type Category,
  type CategoryId,
} from "@/lib/calculators";
import {
  DIRECTORY_PAGE_SIZE,
  sortDirectoryCalculators,
  type DirectorySortOrder,
} from "@/lib/directorySort";
import DESCRIPTIONS from "@/lib/calculatorDescriptions.json";

interface CalculatorsExplorerProps {
  categories: Category[];
  showAllCategoriesOption?: boolean;
  defaultFilter?: CategoryId | "all";
}

type FilterId = CategoryId | "all";

/** On phones only the first few cards show until "Show all" is pressed (CSS hides .is-extra). */
const MOBILE_PREVIEW_COUNT = 8;

export default function CalculatorsExplorer({
  categories,
  showAllCategoriesOption = true,
  defaultFilter = "all",
}: CalculatorsExplorerProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>(defaultFilter);
  const [searchInput, setSearchInput] = useState("");
  const [sortBy, setSortBy] = useState<DirectorySortOrder>("popular");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [pageMultiplier, setPageMultiplier] = useState<{ key: string; count: number }>({ key: "", count: 1 });

  const uniqueCalculators = useMemo(() => buildUniqueCalculators(categories), [categories]);

  const categoryLabelById = useMemo(
    () => new Map(categories.map((category) => [category.id, category.label])),
    [categories]
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<CategoryId, number>();
    for (const calc of uniqueCalculators) {
      for (const cid of calc.categories) {
        counts.set(cid, (counts.get(cid) ?? 0) + 1);
      }
    }
    return counts;
  }, [uniqueCalculators]);

  const activeCategory = activeFilter === "all" ? null : categories.find((c) => c.id === activeFilter) ?? null;

  const query = searchInput.trim().toLowerCase();

  const visibleCalculators = useMemo(() => {
    const filtered = filterDirectoryCalculators(uniqueCalculators, categories, activeFilter, query);
    return sortDirectoryCalculators(filtered, sortBy);
  }, [uniqueCalculators, categories, activeFilter, query, sortBy]);

  const listKey = `${activeFilter}|${query}|${sortBy}`;
  const multiplier = pageMultiplier.key === listKey ? pageMultiplier.count : 1;
  const visibleLimit = Math.min(visibleCalculators.length, multiplier * DIRECTORY_PAGE_SIZE);
  const pagedCalculators = useMemo(
    () => visibleCalculators.slice(0, visibleLimit),
    [visibleCalculators, visibleLimit]
  );
  const remainingCount = Math.max(0, visibleCalculators.length - pagedCalculators.length);

  const hasActiveFilters = activeFilter !== defaultFilter || searchInput.trim() !== "" || sortBy !== "popular";

  const resetFilters = () => {
    setActiveFilter(defaultFilter);
    setSearchInput("");
    setSortBy("popular");
    setPageMultiplier({ key: "", count: 1 });
  };

  const headingText = query
    ? `Search Results`
    : activeCategory
      ? `${activeCategory.emoji} ${activeCategory.label} Calculators`
      : "All Calculators";

  return (
    <div className="calc-explorer">
      <aside className="calc-sidebar">
        {/* Search Bar: Always visible on mobile main view & desktop sidebar */}
        <div className="calc-search-wrap">
          <svg
            className="calc-search-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder={`Search ${uniqueCalculators.length} calculators…`}
            aria-label="Search calculators by name or category"
          />
          {searchInput && (
            <button
              type="button"
              className="calc-search-clear"
              onClick={() => setSearchInput("")}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* Mobile Filter Toggle: Shows selected category name & count */}
        <button
          type="button"
          className="calc-filter-toggle"
          aria-expanded={mobileFiltersOpen}
          onClick={() => setMobileFiltersOpen((open) => !open)}
        >
          <div className="cft-label-wrap">
            <span className="cft-icon">{activeCategory ? activeCategory.emoji : "🗂️"}</span>
            <span className="cft-name truncate">
              {activeCategory ? activeCategory.label : "All Categories"}
            </span>
          </div>
          <div className="cft-right-wrap">
            <span className="cft-badge">
              {visibleCalculators.length}
            </span>
            <span className="cft-chevron">▾</span>
          </div>
        </button>

        {/* Mobile quick action bar when a category is selected */}
        {activeCategory && (
          <div className="calc-mobile-active-category">
            <span className="cmac-current">
              Category: <strong>{activeCategory.label}</strong>
            </span>
            <div className="cmac-actions">
              <button
                type="button"
                className="cmac-reset-btn"
                onClick={() => {
                  setActiveFilter("all");
                  setMobileFiltersOpen(false);
                }}
              >
                ✕ All Categories
              </button>
              <button
                type="button"
                className="cmac-change-btn"
                onClick={() => setMobileFiltersOpen((open) => !open)}
              >
                Change ▾
              </button>
            </div>
          </div>
        )}

        <div className={`calc-sidebar-body${mobileFiltersOpen ? " open" : ""}`}>
          {hasActiveFilters && (
            <div className="calc-sidebar-meta">
              <span className="calc-meta-text">
                {activeCategory ? `${activeCategory.label} (${visibleCalculators.length})` : "Active Filter"}
              </span>
              <button type="button" className="calc-reset-btn" onClick={resetFilters}>
                Reset to All
              </button>
            </div>
          )}

          <ul className="calc-cat-list" role="list">
            {showAllCategoriesOption && (
              <li>
                <button
                  type="button"
                  className={`calc-cat-item${activeFilter === "all" ? " active" : ""}`}
                  aria-pressed={activeFilter === "all"}
                  onClick={() => {
                    setActiveFilter("all");
                    setMobileFiltersOpen(false);
                  }}
                >
                  <span className="calc-cat-item-label">
                    <span>🗂️</span>
                    <span>All Categories</span>
                  </span>
                  <span className="calc-cat-item-count">{uniqueCalculators.length}</span>
                </button>
              </li>
            )}
            {categories.map((category) => (
              <li key={category.id}>
                <button
                  type="button"
                  className={`calc-cat-item${activeFilter === category.id ? " active" : ""}`}
                  aria-pressed={activeFilter === category.id}
                  onClick={() => {
                    setActiveFilter(category.id);
                    setMobileFiltersOpen(false);
                  }}
                >
                  <span className="calc-cat-item-label">
                    <span>{category.emoji}</span>
                    <span>{category.label}</span>
                  </span>
                  <span className="calc-cat-item-count">{categoryCounts.get(category.id) ?? 0}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div className="calc-main">
        <div className="calc-main-header flex-wrap gap-3">
          <div>
            <h2>{headingText}</h2>
            <span className="calc-result-count block mt-0.5" aria-live="polite">
              {formatShowingCount(visibleCalculators.length, uniqueCalculators.length)}
              {visibleCalculators.length > DIRECTORY_PAGE_SIZE ? ` (displaying ${pagedCalculators.length})` : ""}
            </span>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Sort:</span>
            <select
              aria-label="Sort calculators"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as DirectorySortOrder)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="popular">Popular First</option>
              <option value="az">Name (A to Z)</option>
              <option value="za">Name (Z to A)</option>
            </select>
          </label>
        </div>

        {pagedCalculators.length > 0 ? (
          <>
          <div className="calc-results-grid">
            {pagedCalculators.map((calc) => {
              const displayCatId = activeFilter !== "all" ? activeFilter : calc.category;
              const desc = (DESCRIPTIONS as Record<string, string>)[calc.href] ?? "";
              return (
                <a
                  key={calc.href}
                  href={calc.href}
                  className="health-calc-card items-start"
                >
                  <div className="health-calc-card-icon shrink-0">{calc.icon}</div>
                  <div className="min-w-0 flex-1">
                    <div className="health-calc-card-name">{calc.name}</div>
                    <div className="health-calc-card-cat">{categoryLabelById.get(displayCatId)}</div>
                    {desc ? (
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-snug">
                        {desc}
                      </p>
                    ) : null}
                  </div>
                </a>
              );
            })}
          </div>
          {remainingCount > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                onClick={() => setPageMultiplier({ key: listKey, count: multiplier + 1 })}
              >
                Load {Math.min(DIRECTORY_PAGE_SIZE, remainingCount)} More Calculators ({remainingCount} remaining)
              </button>
              <button
                type="button"
                className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-colors cursor-pointer"
                onClick={() => setPageMultiplier({ key: listKey, count: Math.ceil(visibleCalculators.length / DIRECTORY_PAGE_SIZE) })}
              >
                Show All {visibleCalculators.length}
              </button>
            </div>
          )}
          </>
        ) : (
          <div className="calc-empty-state">
            <div className="ces-icon">🔍</div>
            <h3>No Calculators Found</h3>
            <p>
              We couldn&apos;t find any calculators matching your search or filter. Try a different
              term or clear your filters.
            </p>
            <button type="button" className="calc-reset-btn" onClick={resetFilters}>
              Clear Search &amp; Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
