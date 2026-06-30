import React, {
  useState,
  useContext,
  useEffect,
  useRef,
} from "react";
import axios from "axios";

const AppContext = React.createContext();

axios.defaults.xsrfCookieName = "csrftoken";
axios.defaults.xsrfHeaderName = "X-CSRFToken";
axios.defaults.withCredentials = true;

const client = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

const AppProvider = ({ children }) => {
  const options = [
    "Itching",
    "Skin rash",
    "Shivering",
    "Chills",
    "Joint pain",
    "Stomach pain",
    "Acidity",
    "Ulcers on tongue",
    "Muscle wasting",
    "Vomiting",
    "Burning micturition",
    "Spotting urination",
    "Fatigue",
    "Weight gain",
    "Anxiety",
    "Cold hands and feets",
    "Mood swings",
    "Weight loss",
    "Restlessness",
    "Lethargy",
    "Patches in throat",
    "Irregular sugar level",
    "Cough",
    "High fever",
    "Sunken eyes",
    "Breathlessness",
    "Sweating",
    "Dehydration",
    "Indigestion",
    "Headache",
    "Yellowish skin",
    "Dark urine",
    "Nausea",
    "Loss of appetite",
    "Pain behind the eyes",
    "Back pain",
    "Constipation",
    "Abdominal pain",
    "Diarrhea",
    "Mild fever",
    "Yellow urine",
    "Yellowing of eyes",
    "Acute liver failure",
    "Fluid overload",
    "Swelling of stomach",
    "Swelled lymph nodes",
    "Malaise",
    "Blurred and distorted vision",
    "Phlegm",
    "Throat irritation",
    "Redness of eyes",
    "Sinus pressure",
    "Runny nose",
    "Congestion",
    "Chest pain",
    "Weakness in limbs",
    "Fast heart rate",
    "Pain during bowel movements",
    "Pain in anal region",
    "Bloody stool",
    "Irritation in anus",
    "Neck pain",
    "Dizziness",
    "Cramps",
    "Bruising",
    "Obesity",
    "Swollen legs",
    "Swollen blood vessels",
    "Puffy face and eyes",
    "Enlarged thyroid",
    "Brittle nails",
    "Swollen extremeties",
    "Excessive hunger",
    "Extra-marital contacts",
    "Drying and tingling lips",
    "Slurred speech",
    "Knee pain",
    "Hip joint pain",
    "Muscle weakness",
    "Stiff neck",
    "Swelling joints",
    "Movement stiffness",
    "Spinning movements",
    "Loss of balance",
    "Unsteadiness",
    "Weakness of one body side",
    "Loss of smell",
    "Bladder discomfort",
    "Foul smell of urine",
    "Continuous feel of urine",
    "Passage of gases",
    "Internal itching",
    "Toxic look",
    "Depression",
    "Irritability",
    "Muscle pain",
    "Altered sensorium",
    "Red spots over body",
    "Belly pain",
    "Abnormal menstruation",
    "Dischromic patches",
    "Watering from eyes",
    "Increased appetite",
    "Polyuria",
    "Family history",
    "Mucoid sputum",
    "Rusty sputum",
    "Lack of concentration",
    "Visual disturbances",
    "Receiving blood transfusion",
    "Receiving unsterile injections",
    "Coma",
    "Stomach bleeding",
    "Distention of abdomen",
    "History of alcohol consumption",
    "Blood in sputum",
    "Prominent veins on calf",
    "Palpitations",
    "Painful walking",
    "Pus-filled pimples",
    "Blackheads",
    "Scarring",
    "Skin peeling",
    "Silver-like dusting",
    "Small dents in nails",
    "Inflammatory nails",
    "Blister",
    "Red sore around nose",
    "Yellow crust oozing",
  ];

  const [currentUser, setCurrentUser] = useState();
  const [responseCall, setResponseCall] = useState(false);
  const [registrationToggle, setRegistrationToggle] = useState(false);
  const [formBtnText, setFormBtnText] = useState("Register/Login");

  const emailRef = useRef("");
  const usernameRef = useRef("");
  const passwordRef = useRef("");
  const errorRef = useRef("");

  const [age, setAge] = useState("");
  const [medicalhistory, setMedicalHistory] = useState([]);
  const [sex, setSex] = useState("");

  const [loginButtonClicked, setLoginButtonClicked] =
    useState(false);

  const url = "http://127.0.0.1:8000/patient";

  const [data, setData] = useState({});

  const [formData, setFormData] = useState({
    bp_log: {
      date: [],
      high: [],
      low: [],
    },
    blood_glucose: {
      date: [],
      before: [],
      after: [],
    },
  });

  const apiPatientToUi = (apiData) => {
    if (!apiData) return {};
    const ui = {
      ...apiData,
      first_name: apiData.First_Name || "",
      last_name: apiData.Last_Name || "",
      smoke_cons: apiData.smoke || "No",
      alcohol_cons: apiData.alchohol || "No",
    };
    
    // Ensure bp_log has required arrays
    if (!ui.bp_log || typeof ui.bp_log !== 'object') ui.bp_log = {};
    if (!Array.isArray(ui.bp_log.high)) ui.bp_log.high = [];
    if (!Array.isArray(ui.bp_log.low)) ui.bp_log.low = [];
    if (!Array.isArray(ui.bp_log.date)) ui.bp_log.date = [];

    // Ensure blood_glucose has required arrays
    if (!ui.blood_glucose || typeof ui.blood_glucose !== 'object') ui.blood_glucose = {};
    if (!Array.isArray(ui.blood_glucose.before)) ui.blood_glucose.before = [];
    if (!Array.isArray(ui.blood_glucose.after)) ui.blood_glucose.after = [];
    if (!Array.isArray(ui.blood_glucose.date)) ui.blood_glucose.date = [];
    
    return ui;
  };

  const uiPatientToApi = (uiData) => {
    if (!uiData) return {};
    const apiData = { ...uiData };
    
    apiData.First_Name = uiData.first_name || "";
    apiData.Last_Name = uiData.last_name || "";
    apiData.smoke = uiData.smoke_cons || "No";
    apiData.alchohol = uiData.alcohol_cons || "No";
    
    delete apiData.first_name;
    delete apiData.last_name;
    delete apiData.smoke_cons;
    delete apiData.alcohol_cons;
    
    return apiData;
  };

  const fetchData = async () => {
    setResponseCall(true);
    try {
      const res = await client.get("/patient");
      const mapped = apiPatientToUi(res.data);
      setData(mapped);
      setFormData(mapped);
    } catch (err) {
      errorRef.current = err.response?.data?.detail || "Failed to fetch patient details";
    } finally {
      setResponseCall(false);
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (event) => {
    if (event) event.preventDefault();
    setResponseCall(true);
    try {
      const medHistoryArr = typeof formData.medical_history === "string"
        ? formData.medical_history.split(",").map(i => i.trim()).filter(Boolean)
        : formData.medical_history;
      
      const currentMedArr = typeof formData.current_med === "string"
        ? formData.current_med.split(",").map(i => i.trim()).filter(Boolean)
        : formData.current_med;

      const payload = uiPatientToApi({
        ...formData,
        medical_history: medHistoryArr,
        current_med: currentMedArr,
        new_patient: false,
      });

      const res = await client.put("/patient", payload);
      const mapped = apiPatientToUi(res.data);
      setData(mapped);
      setFormData(mapped);
    } catch (err) {
      errorRef.current = err.response?.data?.detail || "Failed to submit profile details";
    } finally {
      setResponseCall(false);
    }
  };

  const handleDashboardChange = (event) => {
    const { name, value } = event.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDashboardSubmit = async (event) => {
    if (event) event.preventDefault();
    setResponseCall(true);
    try {
      const medHistoryArr = typeof data.medical_history === "string"
        ? data.medical_history.split(",").map(i => i.trim()).filter(Boolean)
        : data.medical_history;
      
      const currentMedArr = typeof data.current_med === "string"
        ? data.current_med.split(",").map(i => i.trim()).filter(Boolean)
        : data.current_med;

      const payload = uiPatientToApi({
        ...data,
        medical_history: medHistoryArr,
        current_med: currentMedArr,
      });

      const res = await client.put("/patient", payload);
      const mapped = apiPatientToUi(res.data);
      setData(mapped);
      setFormData(mapped);
    } catch (err) {
      errorRef.current = err.response?.data?.detail || "Failed to update profile";
    } finally {
      setResponseCall(false);
    }
  };

  const submitLogout = () => {
    setResponseCall(true);
    client
      .post("/logout")
      .then(() => {
        setCurrentUser(false);
        setData({});
        setFormData({
          bp_log: { date: [], high: [], low: [] },
          blood_glucose: { date: [], before: [], after: [] },
        });
      })
      .catch((err) => {
        errorRef.current = err.response?.data?.detail || "Logout failed";
      })
      .finally(() => {
        setResponseCall(false);
      });
  };

  const updatePatientData = async (updatedData) => {
    setResponseCall(true);
    try {
      const payload = uiPatientToApi(updatedData);
      const res = await client.put("/patient", payload);
      const mapped = apiPatientToUi(res.data);
      setData(mapped);
      setFormData(mapped);
    } catch (err) {
      errorRef.current = err.response?.data?.detail || "Failed to update details";
      throw err;
    } finally {
      setResponseCall(false);
    }
  };

  useEffect(() => {
    client
      .get("/user")
      .then(function () {
        setCurrentUser(true);
      })
      .catch(function () {
        setCurrentUser(false);
      });
  }, []);

  function update_form_btn() {
    setRegistrationToggle((prev) => {
      const nextToggle = !prev;
      setFormBtnText(nextToggle ? "Log in" : "Register");
      return nextToggle;
    });
    setLoginButtonClicked(true);
  }

  function closeModal() {
    setLoginButtonClicked(false);
  }

  function submitLogin(event) {
    event.preventDefault();
    setResponseCall(true);
    
    return client
      .post("/login", {
        email: emailRef.current,
        password: passwordRef.current,
      })
      .then(() => {
        setCurrentUser(true);
        setResponseCall(false);
        setLoginButtonClicked(false);
      })
      .catch((err) => {
        const errMsg = err.response?.data?.detail || "Login failed";
        errorRef.current = errMsg;
        setResponseCall(false);
        throw err;
      });
  }

  function submitRegistration(event) {
    event.preventDefault();
    setResponseCall(true);
    
    return client
      .post("/register", {
        email: emailRef.current,
        username: usernameRef.current,
        password: passwordRef.current,
      })
      .then(() => {
        setCurrentUser(true);
        setResponseCall(false);
        setLoginButtonClicked(false);
      })
      .catch((err) => {
        const errMsg = err.response?.data?.detail || "Registration failed";
        errorRef.current = errMsg;
        setResponseCall(false);
        throw err;
      });
  }

  return (
    <AppContext.Provider
      value={{
        update_form_btn,
        currentUser,
        setCurrentUser,
        registrationToggle,
        setRegistrationToggle,
        emailRef,
        usernameRef,
        passwordRef,
        age,
        setAge,
        medicalhistory,
        setMedicalHistory,
        sex,
        setSex,
        loginButtonClicked,
        setLoginButtonClicked,
        closeModal,
        submitLogin,
        submitRegistration,
        options,
        data,
        setData,
        formData,
        setFormData,
        errorRef,
        responseCall,
        setResponseCall,
        fetchData,
        handleInputChange,
        handleFormSubmit,
        handleDashboardChange,
        handleDashboardSubmit,
        submitLogout,
        updatePatientData,
        formBtnText,
        setFormBtnText,
        url,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext = () => {
  return useContext(AppContext);
};

export { AppContext, AppProvider };
