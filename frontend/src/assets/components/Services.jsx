import { Link } from "react-router-dom";
import servicesImg from "../img/services-img.svg";
import { useGlobalContext } from "./Context";

const features = [
  {
    mark: "DP",
    title: "Disease Predictor",
    desc: "Select symptoms, run the model, and review likely conditions with readable probability bars and next-step guidance.",
    to: "/disease-predictor",
  },
  {
    mark: "DR",
    title: "Doctor Discovery",
    desc: "Browse verified specialists by medical domain and connect quickly when a prediction or concern needs human review.",
    to: "/doctors",
  },
  {
    mark: "VT",
    title: "Vitals Dashboard",
    desc: "Track BMI, blood pressure, glucose, history, medications, and lifestyle details in a compact health workspace.",
    to: "/dashboard",
  },
];

const Services = () => {
  const { setLoginButtonClicked } = useGlobalContext();

  return (
    <section id="services" className="mw-section-band">
      <div className="mw-container mw-services-intro">
        <div>
          <span className="mw-eyebrow">Clinical workflows</span>
          <h2>Everything patients need before the appointment.</h2>
          <p>
            MediWare turns fragmented healthcare tasks into a guided flow:
            understand symptoms, prepare records, and find the right specialist.
          </p>
          <button
            className="mw-btn mw-btn-primary"
            onClick={() => setLoginButtonClicked(true)}
          >
            Create Patient Profile
          </button>
        </div>

        <img src={servicesImg} alt="Healthcare services dashboard illustration" />
      </div>

      <div className="mw-container">
        <div className="mw-feature-grid">
          {features.map((feature) => (
            <article key={feature.title} className="mw-card mw-feature-card">
              <div className="feature-icon-wrap" aria-hidden="true">
                {feature.mark}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
              <Link className="mw-text-link" to={feature.to}>
                Explore {feature.title}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
