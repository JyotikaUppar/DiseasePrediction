import React from "react";

const Personal = ({ responseData }) => {
  const {
    age,
    sex,
    height,
    weight,
    diet,
    exercise,
    dob_day,
    dob_month,
    dob_year,
    smoke_cons,
    alcohol_cons,
    current_med,
  } = responseData;

  const fields = [
    { label: "Age",                 value: age },
    { label: "Sex",                 value: sex },
    { label: "Height",              value: height ? `${height} cm` : null },
    { label: "Weight",              value: weight ? `${weight} kg` : null },
    { label: "Date of Birth",       value: dob_day ? `${dob_day}/${dob_month}/${dob_year}` : null },
    { label: "Exercise",            value: exercise },
    { label: "Diet",                value: diet },
    { label: "Alcohol",             value: alcohol_cons },
    { label: "Smoking",             value: smoke_cons },
    {
      label: "Current Medications",
      value: Array.isArray(current_med)
        ? current_med.join(", ") || "None"
        : current_med || "None",
      wide: true,
    },
  ].filter((f) => f.value !== null && f.value !== undefined && f.value !== "");

  return (
    <div className="mw-card">
      <h3 className="text-lg font-bold text-slate-900 mb-5">Personal Information</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {fields.map((f) => (
          <div
            key={f.label}
            className={`mw-card-flat ${f.wide ? "col-span-2 sm:col-span-3" : ""}`}
            style={{ padding: "12px 16px" }}
          >
            <p className="mw-label" style={{ marginBottom: "4px" }}>{f.label}</p>
            <p className="text-slate-800 font-semibold text-sm">{f.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Personal;