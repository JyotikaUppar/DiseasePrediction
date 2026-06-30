import { useEffect } from "react";
import axios from "axios";
import PatientForm from "./PatientForm";
import PatientProfile from "./PatientProfile";
import { useGlobalContext } from "./Context";

axios.defaults.xsrfCookieName = "csrftoken";
axios.defaults.xsrfHeaderName = "X-CSRFToken";

const Dashboard = () => {
  const { handleInputChange, formData, handleFormSubmit, data, fetchData } =
    useGlobalContext();

  useEffect(() => {
    fetchData();
    // fetchData is provided by context and intentionally invoked once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const summaryCards = [
    {
      label: "Blood pressure logs",
      value: data?.bp_log?.date?.length ?? 0,
      tone: "primary",
    },
    {
      label: "Glucose entries",
      value: data?.blood_glucose?.date?.length ?? 0,
      tone: "accent",
    },
    {
      label: "Current medicines",
      value: Array.isArray(data?.current_med) ? data.current_med.length : 0,
      tone: "success",
    },
  ];

  return (
    <div className="mw-page">
      <section className="mw-dashboard-hero">
        <div className="mw-container">
          <div className="mw-dashboard-hero__copy">
            <span className="mw-eyebrow">{today}</span>
            <h1>Health Dashboard</h1>
            <p>Monitor your profile, vitals, medical history, and care notes in one place.</p>
          </div>
          <div className="mw-dashboard-stats">
            {summaryCards.map((card) => (
              <article key={card.label} className={`mw-stat-card mw-stat-card--${card.tone}`}>
                <span>{card.label}</span>
                <p>{card.value}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="mw-container mw-dashboard-content">
        <PatientForm
          profileData={formData}
          handleInputChange={handleInputChange}
          handleFormSubmit={handleFormSubmit}
          patientData={data}
        />
        <PatientProfile responseData={data} />
      </div>
    </div>
  );
};

export default Dashboard;
