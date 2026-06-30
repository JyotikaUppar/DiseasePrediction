import React, { useCallback, useEffect } from "react";
import { useGlobalContext } from "./Context";

const Record = ({ record, setRecord }) => {
  const { handleDashboardChange, data, handleDashboardSubmit } = useGlobalContext();

  const closeRecord = useCallback(() => setRecord(false), [setRecord]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (e.target.classList.contains("mw-modal-backdrop")) closeRecord();
    };
    if (record) document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [record, closeRecord]);

  if (!record) return null;

  const medArray = Array.isArray(data.current_med)
    ? data.current_med.join(", ")
    : data.current_med || "";

  const histArray = Array.isArray(data.medical_history)
    ? data.medical_history.join(", ")
    : data.medical_history || "";

  return (
    <div className="mw-modal-backdrop">
      <div className="mw-modal-card" style={{ maxWidth: "520px" }}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
              Medical Records
            </h2>
            <p className="text-sm mt-0.5" style={{ color: "var(--color-text-secondary)" }}>
              Update medications and health history
            </p>
          </div>
          <button
            onClick={closeRecord}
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
          onSubmit={(e) => { e.preventDefault(); closeRecord(); handleDashboardSubmit(e); }}
        >
          <div className="mw-input-group">
            <label className="mw-label">Current Medications</label>
            <textarea
              name="current_med"
              rows={3}
              value={medArray}
              onChange={handleDashboardChange}
              className="mw-input resize-none"
              placeholder="e.g. Metformin, Vitamin D, Aspirin (separate with commas)"
            />
            <p className="text-xs mt-1" style={{ color: "var(--color-text-tertiary)" }}>
              Separate multiple medications with commas
            </p>
          </div>

          <div className="mw-input-group">
            <label className="mw-label">Medical History</label>
            <textarea
              name="medical_history"
              rows={3}
              value={histArray}
              onChange={handleDashboardChange}
              className="mw-input resize-none"
              placeholder="e.g. Diabetes, Hypertension (separate with commas)"
            />
            <p className="text-xs mt-1" style={{ color: "var(--color-text-tertiary)" }}>
              Separate multiple conditions with commas
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={closeRecord} className="mw-btn mw-btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" className="mw-btn mw-btn-primary flex-1">
              Save Records
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Record;
