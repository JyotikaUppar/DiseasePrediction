import React, { useCallback, useEffect } from "react";
import { useGlobalContext } from "./Context";

const ConsumptionModal = ({ consumptionModal, setConsumptionModal }) => {
  const { handleDashboardChange, data, handleDashboardSubmit } = useGlobalContext();

  const closeConsumptionModal = useCallback(() => setConsumptionModal(false), [setConsumptionModal]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (e.target.classList.contains("mw-modal-backdrop")) closeConsumptionModal();
    };
    if (consumptionModal) document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [consumptionModal, closeConsumptionModal]);

  if (!consumptionModal) return null;

  return (
    <div className="mw-modal-backdrop">
      <div className="mw-modal-card">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
              Lifestyle &amp; Habits
            </h2>
            <p className="text-sm mt-0.5" style={{ color: "var(--color-text-secondary)" }}>
              Keep your consumption data up to date
            </p>
          </div>
          <button
            onClick={closeConsumptionModal}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: "var(--color-surface)" }}
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="var(--color-text-secondary)" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            handleDashboardSubmit(e);
            closeConsumptionModal();
          }}
        >
          <div className="mw-input-group">
            <label className="mw-label">Smoking Habits</label>
            <select
              name="smoke_cons"
              value={data.smoke_cons || ""}
              onChange={handleDashboardChange}
              className="mw-select"
            >
              <option value="No Consumption">Non-Smoker</option>
              <option value="Mild Smoking">Mild Smoking</option>
              <option value="Oftenly Smokes/ Addiction">Addiction</option>
            </select>
          </div>

          <div className="mw-input-group">
            <label className="mw-label">Alcohol Consumption</label>
            <select
              name="alcohol_cons"
              value={data.alcohol_cons || ""}
              onChange={handleDashboardChange}
              className="mw-select"
            >
              <option value="No Consumption">No Consumption</option>
              <option value="Mild Consumption">Mild</option>
              <option value="High Consumption">High Consumption</option>
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={closeConsumptionModal} className="mw-btn mw-btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" className="mw-btn mw-btn-primary flex-1">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ConsumptionModal;
