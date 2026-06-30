import React, { useCallback, useEffect, useState } from "react";
import { useGlobalContext } from "./Context";

const LogModal = ({ logModal, setLogModal }) => {
  const { data, updatePatientData } = useGlobalContext();

  // Controlled state (fixes the useRef-with-MUI bug)
  const [bpHigh, setBpHigh] = useState("");
  const [bpLow, setBpLow] = useState("");
  const [glucoseBefore, setGlucoseBefore] = useState("");
  const [glucoseAfter, setGlucoseAfter] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const getTodayString = () => {
    const d = new Date();
    const year = d.getFullYear().toString().substr(-2);
    const month = d.toLocaleString("default", { month: "short" });
    const day = d.getDate();
    return `${day} ${month} '${year}`;
  };

  const dateString = getTodayString();

  const closeLogModal = useCallback(() => setLogModal(false), [setLogModal]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const updatedData = JSON.parse(JSON.stringify(data));

    if (bpHigh !== "" && bpLow !== "") {
      updatedData.bp_log.high.push(Number(bpHigh));
      updatedData.bp_log.low.push(Number(bpLow));
      updatedData.bp_log.date.push(dateString);
    }

    if (glucoseBefore !== "" && glucoseAfter !== "") {
      updatedData.blood_glucose.before.push(Number(glucoseBefore));
      updatedData.blood_glucose.after.push(Number(glucoseAfter));
      updatedData.blood_glucose.date.push(dateString);
    }

    try {
      await updatePatientData(updatedData);
    } catch {
      // Context keeps the latest API error for display elsewhere.
    } finally {
      setSubmitting(false);
      closeLogModal();
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (e.target.classList.contains("mw-modal-backdrop")) closeLogModal();
    };
    if (logModal) document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [logModal, closeLogModal]);

  if (!logModal) return null;

  return (
    <div className="mw-modal-backdrop">
      <div className="mw-modal-card" style={{ maxWidth: "480px" }}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
              Medical Log
            </h2>
            <p className="text-sm mt-0.5" style={{ color: "var(--color-text-secondary)" }}>
              {dateString}
            </p>
          </div>
          <button
            onClick={closeLogModal}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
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

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* BP Section */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: "var(--color-primary-light)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--color-primary)"
                  xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
                </svg>
              </div>
              <h3 className="text-sm font-700" style={{ color: "var(--color-text-primary)", fontWeight: 700 }}>
                Blood Pressure
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="mw-input-group">
                <label className="mw-label">Systolic (High)</label>
                <input
                  type="number"
                  placeholder="e.g. 120"
                  value={bpHigh}
                  onChange={(e) => setBpHigh(e.target.value)}
                  className="mw-input"
                  min="0"
                  max="300"
                />
              </div>
              <div className="mw-input-group">
                <label className="mw-label">Diastolic (Low)</label>
                <input
                  type="number"
                  placeholder="e.g. 80"
                  value={bpLow}
                  onChange={(e) => setBpLow(e.target.value)}
                  className="mw-input"
                  min="0"
                  max="200"
                />
              </div>
            </div>
          </div>

          {/* Glucose Section */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: "var(--color-success-light)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 className="text-sm font-700" style={{ color: "var(--color-text-primary)", fontWeight: 700 }}>
                Glucose Level
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="mw-input-group">
                <label className="mw-label">Before Breakfast</label>
                <input
                  type="number"
                  placeholder="mg/dL"
                  value={glucoseBefore}
                  onChange={(e) => setGlucoseBefore(e.target.value)}
                  className="mw-input"
                  min="0"
                />
              </div>
              <div className="mw-input-group">
                <label className="mw-label">After Breakfast</label>
                <input
                  type="number"
                  placeholder="mg/dL"
                  value={glucoseAfter}
                  onChange={(e) => setGlucoseAfter(e.target.value)}
                  className="mw-input"
                  min="0"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={closeLogModal} className="mw-btn mw-btn-secondary flex-1">
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="mw-btn mw-btn-primary flex-1"
            >
              {submitting ? "Saving..." : "Save Log"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LogModal;
