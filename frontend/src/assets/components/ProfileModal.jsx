import React, { useCallback, useEffect } from "react";
import { useGlobalContext } from "./Context";

const ProfileModal = ({ profileModal, setProfileModal }) => {
  const { handleDashboardChange, data, handleDashboardSubmit } = useGlobalContext();

  const closeModal = useCallback(() => setProfileModal(false), [setProfileModal]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (e.target.classList.contains("mw-modal-backdrop")) closeModal();
    };
    if (profileModal) document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [profileModal, closeModal]);

  if (!profileModal) return null;

  const inputClass = "mw-input";
  const selectClass = "mw-select";
  const labelClass = "mw-label";

  return (
    <div className="mw-modal-backdrop" style={{ zIndex: 50 }}>
      <div className="mw-modal-card mw-modal-card-lg" style={{ maxHeight: "90vh", overflowY: "auto" }}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
              Edit Profile
            </h2>
            <p className="text-sm mt-0.5" style={{ color: "var(--color-text-secondary)" }}>
              Update your personal information
            </p>
          </div>
          <button
            onClick={closeModal}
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
          onSubmit={(e) => { e.preventDefault(); handleDashboardSubmit(e); closeModal(); }}
          className="flex flex-col gap-5"
        >
          {/* Name row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="mw-input-group">
              <label className={labelClass}>First Name</label>
              <input name="first_name" value={data.first_name || ""} onChange={handleDashboardChange} className={inputClass} placeholder="First name" />
            </div>
            <div className="mw-input-group">
              <label className={labelClass}>Last Name</label>
              <input name="last_name" value={data.last_name || ""} onChange={handleDashboardChange} className={inputClass} placeholder="Last name" />
            </div>
          </div>

          {/* Age + Sex */}
          <div className="grid grid-cols-2 gap-4">
            <div className="mw-input-group">
              <label className={labelClass}>Age</label>
              <input type="number" name="age" value={data.age || ""} onChange={handleDashboardChange} className={inputClass} placeholder="Age" min="0" max="120" />
            </div>
            <div className="mw-input-group">
              <label className={labelClass}>Sex</label>
              <select name="sex" value={data.sex || ""} onChange={handleDashboardChange} className={selectClass}>
                <option value="">Select...</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Others">Others</option>
              </select>
            </div>
          </div>

          {/* Height + Weight */}
          <div className="grid grid-cols-2 gap-4">
            <div className="mw-input-group">
              <label className={labelClass}>Height (cm)</label>
              <input type="number" name="height" value={data.height || ""} onChange={handleDashboardChange} className={inputClass} placeholder="e.g. 170" />
            </div>
            <div className="mw-input-group">
              <label className={labelClass}>Weight (kg)</label>
              <input type="number" name="weight" value={data.weight || ""} onChange={handleDashboardChange} className={inputClass} placeholder="e.g. 65" />
            </div>
          </div>

          {/* DOB */}
          <div>
            <label className={labelClass}>Date of Birth</label>
            <div className="grid grid-cols-3 gap-3 mt-1">
              <input type="number" name="dob_day" value={data.dob_day || ""} onChange={handleDashboardChange} className={inputClass} placeholder="Day" min="1" max="31" />
              <input type="number" name="dob_month" value={data.dob_month || ""} onChange={handleDashboardChange} className={inputClass} placeholder="Month" min="1" max="12" />
              <input type="number" name="dob_year" value={data.dob_year || ""} onChange={handleDashboardChange} className={inputClass} placeholder="Year" min="1900" max="2100" />
            </div>
          </div>

          {/* Diet + Exercise */}
          <div className="grid grid-cols-2 gap-4">
            <div className="mw-input-group">
              <label className={labelClass}>Diet Type</label>
              <select name="diet" value={data.diet || ""} onChange={handleDashboardChange} className={selectClass}>
                <option value="">Select...</option>
                <option value="Vegan">Vegan</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
              </select>
            </div>
            <div className="mw-input-group">
              <label className={labelClass}>Exercise</label>
              <select name="exercise" value={data.exercise || ""} onChange={handleDashboardChange} className={selectClass}>
                <option value="">Select...</option>
                <option value="Yoga">Yoga</option>
                <option value="Mild Exercises">Mild - Walks, Jogs</option>
                <option value="Heavy Exercises">Heavy - Running, Lifting</option>
                <option value="No">No Exercise</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={closeModal} className="mw-btn mw-btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" className="mw-btn mw-btn-primary flex-1">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileModal;
