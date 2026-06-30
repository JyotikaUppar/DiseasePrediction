import { useState, useEffect } from "react";
import { Autocomplete, TextField } from "@mui/material";
import axios from "axios";
import { useGlobalContext } from "./Context";
import Prediction from "./Prediction";
import dpImg from "../img/dp-image.svg";

const emptyStatus = {
  type: "idle",
  message: "Add symptoms and run the predictor to see ranked possibilities.",
};

const DpWindow = () => {
  const { options } = useGlobalContext();

  const [symptoms, setSymptoms] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [requestPayload, setRequestPayload] = useState("");
  const [allSymptoms, setAllSymptoms] = useState(Array(options.length + 1).fill("0"));
  const [selectedSymptom, setSelectedSymptom] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(emptyStatus);

  const handleAddSymptom = () => {
    if (!selectedSymptom) {
      setStatus({
        type: "warning",
        message: "Select a symptom from the list before adding it.",
      });
      return;
    }

    if (symptoms.includes(selectedSymptom)) {
      setStatus({
        type: "warning",
        message: `${selectedSymptom} has already been added.`,
      });
      return;
    }

    const symptomIndex = options.indexOf(selectedSymptom) + 1;
    setSelectedSymptom(null);
    setSymptoms((prev) => [...prev, selectedSymptom]);
    setAllSymptoms((prev) => {
      const next = [...prev];
      next[symptomIndex] = "1";
      return next;
    });
    setStatus({
      type: "success",
      message: `${selectedSymptom} added. Add more symptoms or run the predictor.`,
    });
  };

  const handlePredict = () => {
    if (symptoms.length === 0) {
      setStatus({
        type: "warning",
        message: "Add at least one symptom before running a prediction.",
      });
      return;
    }
    setPrediction(null);
    setIsLoading(true);
    setStatus({ type: "loading", message: "Analysing your symptom pattern..." });
    setRequestPayload(allSymptoms.join(""));
  };

  const clearSymptoms = () => {
    setSymptoms([]);
    setAllSymptoms(Array(options.length + 1).fill("0"));
    setPrediction(null);
    setRequestPayload("");
    setStatus(emptyStatus);
  };

  const removeSymptom = (symptom) => {
    const symptomIndex = options.indexOf(symptom) + 1;
    const nextSymptoms = symptoms.filter((item) => item !== symptom);

    setSymptoms(nextSymptoms);
    setAllSymptoms((prev) => {
      const next = [...prev];
      next[symptomIndex] = "0";
      return next;
    });

    if (nextSymptoms.length === 0) {
      setPrediction(null);
      setRequestPayload("");
      setStatus(emptyStatus);
    }
  };

  useEffect(() => {
    if (!requestPayload) return;

    let cancelled = false;
    axios
      .get(`http://127.0.0.1:8000/prediction/${requestPayload}`)
      .then((response) => {
        if (cancelled) return;
        setPrediction(response.data);
        setStatus({
          type: "success",
          message: "Prediction complete. Review the ranked results below.",
        });
      })
      .catch(() => {
        if (cancelled) return;
        setPrediction(null);
        setStatus({
          type: "error",
          message: "We could not reach the prediction service. Check the backend and try again.",
        });
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [requestPayload]);

  const alertClass =
    status.type === "error"
      ? "mw-alert-danger"
      : status.type === "success"
        ? "mw-alert-success"
        : status.type === "warning"
          ? "mw-alert-warning"
          : "mw-alert-neutral";

  return (
    <div className="dpWindow mw-page w-full">
      <section className="mw-page-hero">
        <div className="mw-container mw-page-hero__inner">
          <span className="mw-eyebrow">AI Disease Predictor</span>
          <h1>Understand symptoms before the appointment.</h1>
          <p>
            Search and add symptoms, then run MediWare's model to review likely
            conditions, confidence levels, and recommended next steps.
          </p>
        </div>
      </section>

      <section className="mw-container mw-predictor-layout">
        <div className="mw-predictor-main">
          <form
            className="mw-card mw-symptom-search"
            onSubmit={(event) => {
              event.preventDefault();
              handleAddSymptom();
            }}
          >
            <div className="mw-form-copy">
              <span className="mw-label">Symptom input</span>
              <h2>Add symptoms</h2>
              <p>Use clinical symptom names from the dropdown for better results.</p>
            </div>
            <Autocomplete
              options={options}
              value={selectedSymptom}
              onChange={(_, newValue) => {
                setSelectedSymptom(newValue);
                if (status.type !== "idle") setStatus(emptyStatus);
              }}
              className="mw-autocomplete"
              renderInput={(params) => (
                <TextField
                  {...params}
                  variant="outlined"
                  label="Search symptoms"
                  size="small"
                  inputProps={{
                    ...params.inputProps,
                    "aria-label": "Search symptoms",
                  }}
                />
              )}
            />
            <button type="submit" className="mw-btn mw-btn-primary">
              Add Symptom
            </button>
          </form>

          <div className={`mw-alert ${alertClass}`} role="status">
            {status.message}
          </div>

          <div className="mw-card mw-symptoms-panel">
            <div className="mw-panel-heading">
              <div>
                <span className="mw-label">Selected symptoms</span>
                <h2>Your symptom set</h2>
              </div>
              {symptoms.length > 0 && (
                <button onClick={clearSymptoms} className="mw-btn mw-btn-danger mw-btn-sm">
                  Clear All
                </button>
              )}
            </div>

            <div className="mw-tag-zone">
              {symptoms.length === 0 ? (
                <div className="mw-empty-state">
                  <strong>No symptoms selected</strong>
                  <span>Start with the symptom that feels most prominent.</span>
                </div>
              ) : (
                symptoms.map((symptom) => (
                  <span key={symptom} className="mw-symptom-tag">
                    {symptom}
                    <button
                      type="button"
                      aria-label={`Remove ${symptom}`}
                      onClick={() => removeSymptom(symptom)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                      </svg>
                    </button>
                  </span>
                ))
              )}
            </div>

            <button
              onClick={handlePredict}
              disabled={symptoms.length === 0 || isLoading}
              className="mw-btn mw-btn-primary mw-btn-lg w-full"
            >
              {isLoading ? (
                <>
                  <span className="mw-spinner mw-spinner-sm" />
                  Analysing
                </>
              ) : (
                "Predict Disease"
              )}
            </button>
          </div>
        </div>

        <aside className="mw-predictor-side">
          <div className="mw-card mw-result-card">
            <div className="mw-panel-heading">
              <div>
                <span className="mw-label">Prediction result</span>
                <h2>Ranked conditions</h2>
              </div>
            </div>

            {isLoading ? (
              <div className="mw-result-skeleton" aria-label="Loading prediction results">
                <span className="mw-skeleton" />
                <span className="mw-skeleton" />
                <span className="mw-skeleton" />
              </div>
            ) : prediction ? (
              <Prediction prediction={prediction} />
            ) : (
              <div className="mw-empty-state mw-empty-state--tall">
                <strong>Results will appear here</strong>
                <span>Confidence bars and care recommendations will show after analysis.</span>
              </div>
            )}
          </div>

          <div className="mw-card mw-recommendation-card">
            <img src={dpImg} alt="Disease predictor decision-support illustration" />
            <h3>Use results responsibly</h3>
            <p>
              MediWare supports care decisions, but it does not replace a
              clinician. Seek urgent care for severe or rapidly worsening symptoms.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default DpWindow;
