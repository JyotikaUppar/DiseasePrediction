import { Link } from "react-router-dom";
import heroImg from "../img/hero-img.svg";
import { useGlobalContext } from "./Context";

const Hero = () => {
  const { setLoginButtonClicked, setRegistrationToggle } = useGlobalContext();

  const openRegistration = () => {
    setRegistrationToggle(true);
    setLoginButtonClicked(true);
  };

  return (
    <section className="mw-hero">
      <div className="mw-container mw-hero__grid">
        <div className="mw-hero__copy">
          <span className="hero-badge">AI-powered healthcare platform</span>

          <h1>Predict symptoms, track vitals, and find care faster.</h1>

          <p className="mw-hero__lead">
            MediWare brings disease prediction, health records, doctor discovery,
            and vital tracking into one calm, clinical workspace for everyday care.
          </p>

          <div className="mw-hero__actions">
            <button className="mw-btn mw-btn-primary mw-btn-lg" onClick={openRegistration}>
              Start for Free
            </button>
            <Link className="mw-btn mw-btn-secondary mw-btn-lg" to="/doctors">
              Find Doctors
            </Link>
          </div>

          <div className="mw-hero__trust" aria-label="MediWare platform highlights">
            <span className="hero-stat-chip">150+ disease classes</span>
            <span className="hero-stat-chip">20+ specialties</span>
            <span className="hero-stat-chip">Secure health profile</span>
          </div>
        </div>

        <div className="mw-hero__visual">
          <img
            src={heroImg}
            alt="Clinician reviewing digital healthcare data"
            className="hero-image-float"
          />
          <div className="mw-hero-card mw-hero-card--top">
            <span className="mw-status-dot" />
            <div>
              <strong>Prediction ready</strong>
              <small>Symptoms analysed in seconds</small>
            </div>
          </div>
          <div className="mw-hero-card mw-hero-card--bottom">
            <strong>95%</strong>
            <small>Model confidence surfaced clearly</small>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
