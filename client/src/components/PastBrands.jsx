import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { History, Trash2, X } from "lucide-react";

function formatDate(dateValue) {
  try {
    return new Date(dateValue).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  } catch (error) {
    return "Unknown date";
  }
}

export default function PastBrands({
  isOpen,
  onClose,
  brands,
  activeBrandId,
  loading,
  error,
  onSelectBrand,
  onDeleteBrand,
  deletingId
}) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            type="button"
            className="sidebar-backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.aside
            className="past-brands-panel brutalist-card accent-blue"
            initial={{ x: "-110%", opacity: 0.7 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-110%", opacity: 0.7 }}
            transition={{ type: "spring", stiffness: 240, damping: 26 }}
          >
            <div className="panel-header">
              <div className="panel-title-wrap">
                <span className="section-kicker">Archive</span>
                <h2 className="panel-title">Past Brands</h2>
                <p className="sidebar-message">Reopen or delete saved brand guides.</p>
              </div>

              <button type="button" className="brutalist-btn ghost mini" onClick={onClose}>
                <X size={16} />
                Close
              </button>
            </div>

            <div className="panel-body">
              {loading ? (
                <p className="sidebar-message">Loading your saved brand guides...</p>
              ) : null}

              {error ? <p className="error-text">{error}</p> : null}

              {!loading && !brands.length ? (
                <div className="empty-state-card brutalist-card accent-amber">
                  <History size={18} />
                  <h2>No saved brands yet</h2>
                  <p className="empty-copy">
                    Generate your first identity package and it will appear here
                    for instant revisits.
                  </p>
                </div>
              ) : null}

              <div className="history-list">
                {brands.map((brand) => (
                  <div
                    key={brand.id}
                    className={`history-item ${activeBrandId === brand.id ? "active" : ""}`}
                  >
                    <div className="history-main">
                      <span className="mini-label">{brand.industry}</span>
                      <strong>{brand.businessName}</strong>
                      <span className="support-line">{brand.targetAudience}</span>
                      <small>{formatDate(brand.createdAt)}</small>
                    </div>

                    <div className="history-actions">
                      <button
                        type="button"
                        className="brutalist-btn ghost mini history-select"
                        onClick={() => onSelectBrand(brand)}
                      >
                        View
                      </button>

                      <button
                        type="button"
                        className="brutalist-btn ghost mini danger history-delete"
                        onClick={() => onDeleteBrand(brand.id)}
                        disabled={deletingId === brand.id}
                      >
                        <Trash2 size={15} />
                        {deletingId === brand.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
