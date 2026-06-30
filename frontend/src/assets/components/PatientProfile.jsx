import Calendar from "./calender";
import Sidebar from "./Sidebar";
import Record from "./Record";
import BP_chart from "./bp_chart";
import LogModal from "./LogModal";
import BP_Log from "./bp_log";
import ProfileModal from "./ProfileModal";
import GlucoseLevel from "./Glucoselevel";
import Sugar_chart from "./SugarChart";
import Personal from "./Personal";
import MedicalHistory from "./MedicalHistory";
import ConsumptionModal from "./ConsumptionModal";
import React, { useState } from "react";

const getBmiClass = (bmi) => {
  if (bmi < 18.5) return "bmi-underweight";
  if (bmi < 25)   return "bmi-normal";
  if (bmi < 30)   return "bmi-overweight";
  return "bmi-obese";
};

const getBmiLabel = (bmi) => {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25)   return "Normal";
  if (bmi < 30)   return "Overweight";
  return "Obese";
};

const PatientProfile = ({ responseData }) => {
  const [record, setRecord]                     = useState(false);
  const [logModal, setLogModal]                 = useState(false);
  const [profileModal, setProfileModal]         = useState(false);
  const [consumptionModal, setConsumptionModal] = useState(false);

  const { first_name, last_name, height, weight } = responseData;

  if (responseData.new_patient) return null;

  if (Object.keys(responseData).length === 0) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="mw-spinner" />
      </div>
    );
  }

  const bmi = height && weight ? weight / ((height / 100) * (height / 100)) : 0;
  const bmiClass = getBmiClass(bmi);
  const bmiLabel = getBmiLabel(bmi);

  return (
    <div className="mw-animate-in">
      {/* Greeting card */}
      <div className="mw-card mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-slate-500 text-sm font-medium">Welcome back</p>
          <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
            {first_name} {last_name}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-slate-500">BMI</span>
          <span
            className={`px-4 py-2 rounded-xl font-bold text-lg ${bmiClass}`}
          >
            {bmi.toFixed(1)}
            <span className="text-sm font-medium ml-2 opacity-80">
              {bmiLabel}
            </span>
          </span>
        </div>
      </div>

      {/* Main grid */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Sidebar */}
        <div className="mw-sidebar lg:flex-shrink-0 lg:w-24 flex-row lg:flex-col">
          <Sidebar
            setRecord={setRecord}
            setLogModal={setLogModal}
            setProfileModal={setProfileModal}
            setConsumptionModal={setConsumptionModal}
          />
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Charts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="mw-card">
              <BP_chart chartData={responseData.bp_log} />
            </div>
            <div className="mw-card">
              <Sugar_chart chartData={responseData.blood_glucose} />
            </div>
          </div>

          {/* Personal info */}
          <Personal responseData={responseData} />
        </div>

        {/* Right column */}
        <div className="lg:w-80 flex flex-col gap-4">
          {/* Calendar */}
          <div className="mw-card overflow-hidden p-0">
            <Calendar />
          </div>

          {/* Medical history */}
          <div className="mw-card">
            <MedicalHistory data={responseData.medical_history} />
          </div>

          {/* Glucose */}
          <div className="mw-card">
            <h2 className="font-bold text-slate-800 mb-3">Glucose</h2>
            <GlucoseLevel responseData={responseData} />
          </div>

          {/* Blood Pressure */}
          <div className="mw-card">
            <h2 className="font-bold text-slate-800 mb-3">Blood Pressure</h2>
            <BP_Log responseData={responseData} />
          </div>
        </div>
      </div>

      {/* Modals */}
      <Record setRecord={setRecord} record={record} />
      <LogModal setLogModal={setLogModal} logModal={logModal} />
      <ProfileModal setProfileModal={setProfileModal} profileModal={profileModal} />
      <ConsumptionModal
        consumptionModal={consumptionModal}
        setConsumptionModal={setConsumptionModal}
      />
    </div>
  );
};

export default PatientProfile;
