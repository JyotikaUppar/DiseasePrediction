import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { Autocomplete, TextField } from "@mui/material";
import DoctorProfile from "./Doctorprofile";
import SkeletonLoader from "./Skeletonloader";

const docOptions = [
  "Family Medicine",
  "Internal Medicine",
  "Pediatrician",
  "Gynecologist",
  "Cardiologist",
  "Oncologist",
  "Gastroenterologist",
  "Pulmonologist",
  "Infectious disease",
  "Nephrologist",
  "Endocrinologist",
  "Ophthalmologist",
  "Otolaryngologist",
  "Dermatologist",
  "Psychiatrist",
  "Neurologist",
  "Radiologist",
  "Anesthesiologist",
  "Surgeon",
  "Physician executive",
];

const ContactDoctor = () => {
  const [doctors, setDoctors] = useState([]);
  const [speciality, setSpeciality] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  const fetchDoctors = useCallback(async (type) => {
    setLoading(true);
    setStatus("");
    try {
      const response = await axios.get(`http://127.0.0.1:8000/doctor/${type}`);
      setDoctors(response.data);
    } catch {
      setDoctors([]);
      setStatus("Doctor directory is unavailable. Check the backend and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => fetchDoctors("All"), 0);
    return () => window.clearTimeout(timer);
  }, [fetchDoctors]);

  const handleSearch = () => {
    if (!speciality || !docOptions.includes(speciality)) {
      setStatus("Please select a valid specialty from the list.");
      return;
    }
    fetchDoctors(speciality);
  };

  const handleReset = () => {
    setSpeciality(null);
    fetchDoctors("All");
  };

  return (
    <section className="mw-page">
      <div className="mw-page-hero">
        <div className="mw-container mw-page-hero__inner">
          <span className="mw-eyebrow">Doctors</span>
          <h1>Find the right specialist for your next step.</h1>
          <p>
            Browse verified doctors across key medical domains and connect when
            your symptoms or dashboard trends need clinical review.
          </p>
        </div>
      </div>

      <div className="mw-container mw-directory">
        <div className="mw-card mw-directory-search">
          <div className="mw-form-copy">
            <span className="mw-label">Doctor directory</span>
            <h2>Filter by specialty</h2>
          </div>
          <Autocomplete
            options={docOptions}
            value={speciality}
            onChange={(_, newValue) => {
              setSpeciality(newValue);
              setStatus("");
            }}
            className="mw-autocomplete"
            renderInput={(params) => (
              <TextField
                {...params}
                variant="outlined"
                label="Select a specialty"
                size="small"
                inputProps={{
                  ...params.inputProps,
                  "aria-label": "Select a doctor specialty",
                }}
              />
            )}
          />
          <div className="mw-inline-actions">
            <button onClick={handleSearch} className="mw-btn mw-btn-primary">
              Search
            </button>
            <button onClick={handleReset} className="mw-btn mw-btn-secondary">
              Reset
            </button>
          </div>
        </div>

        {status && <div className="mw-alert mw-alert-warning">{status}</div>}

        {loading ? (
          <SkeletonLoader />
        ) : doctors.length === 0 ? (
          <div className="mw-empty-state mw-empty-state--page">
            <strong>No doctors found</strong>
            <span>Try another specialty or reset to view all available doctors.</span>
            <button onClick={handleReset} className="mw-btn mw-btn-ghost">
              View All Doctors
            </button>
          </div>
        ) : (
          <DoctorProfile doctors={doctors} />
        )}
      </div>
    </section>
  );
};

export default ContactDoctor;
