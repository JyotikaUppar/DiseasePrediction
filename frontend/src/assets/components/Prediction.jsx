import { Link } from "react-router-dom";

const Prediction = ({ prediction }) => {
  if (!prediction || prediction.length === 0) return null;

  const diseases = prediction[0].diseases || [];
  const probabilities = prediction[0].diseases_prob || [];
  const topProbability = probabilities[0] ?? 0;

  const getTone = (probability) => {
    if (probability >= 0.7) return "danger";
    if (probability >= 0.4) return "warning";
    return "success";
  };

  const showConsult = topProbability > 0.5;

  return (
    <div className="mw-prediction-list">
      {diseases.map((disease, index) => {
        const probability = probabilities[index] ?? 0;
        const percentage = Math.round(probability * 100);
        const tone = getTone(probability);

        return (
          <article
            key={`${disease}-${index}`}
            className={`mw-prediction-row ${index === 0 ? "is-top" : ""}`}
          >
            <div className="mw-prediction-row__head">
              <strong>{disease}</strong>
              <span className={`mw-probability mw-probability--${tone}`}>
                {percentage}%
              </span>
            </div>
            <div className="mw-progress-track" aria-label={`${disease} probability ${percentage}%`}>
              <div
                className={`mw-progress-fill mw-progress-fill--${tone}`}
                style={{ width: `${percentage}%` }}
              />
            </div>
            {index === 0 && <span className="mw-badge mw-badge-primary">Most likely match</span>}
          </article>
        );
      })}

      {showConsult ? (
        <div className="mw-care-callout">
          <div>
            <strong>Specialist review recommended</strong>
            <p>Use this result as context and speak with a qualified doctor.</p>
          </div>
          <Link to="/doctors" className="mw-btn mw-btn-primary mw-btn-sm">
            Find Doctor
          </Link>
        </div>
      ) : (
        <div className="mw-alert mw-alert-success">
          No urgent probability signal detected. Keep monitoring symptoms.
        </div>
      )}
    </div>
  );
};

export default Prediction;
