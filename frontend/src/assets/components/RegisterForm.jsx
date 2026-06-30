import { useState } from "react";
import { TextField } from "@mui/material";
import SignIn from "./GoogleSign";
import { useGlobalContext } from "./Context";

const passwordRegex =
  /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

const RegisterForm = () => {
  const {
    submitRegistration,
    emailRef,
    usernameRef,
    passwordRef,
    closeModal,
    update_form_btn,
  } = useGlobalContext();

  const [userEmail, setUserEmail] = useState("");
  const [userUsername, setUserUsername] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [emailExists, setEmailExists] = useState("");
  const [registrationError, setRegistrationError] = useState("");

  const isPasswordValid = passwordRegex.test(userPassword);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setEmailExists("");
    setRegistrationError("");

    if (!isPasswordValid) {
      setRegistrationError(
        "Use at least 8 characters with a letter, number, and special character."
      );
      return;
    }

    try {
      const fetchResponse = await fetch(
        `http://127.0.0.1:8000/check_email?email=${encodeURIComponent(userEmail)}`
      );
      const data = await fetchResponse.json();

      if (data.email_exists) {
        setEmailExists("Email already exists.");
        return;
      }

      await submitRegistration(event);
    } catch (err) {
      setRegistrationError(
        err.response?.data?.detail || "Registration failed. Please try again."
      );
    }
  };

  const switchToLogin = (e) => {
    e.preventDefault();
    update_form_btn();
  };

  return (
    <div>
      <div className="mw-modal-header">
        <div>
          <span className="mw-eyebrow">New patient profile</span>
          <h2>Create your account</h2>
          <p>Save your health profile and access MediWare tools securely.</p>
        </div>
        <button
          onClick={closeModal}
          aria-label="Close registration modal"
          className="mw-icon-button"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
          </svg>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mw-auth-form">
        <TextField
          id="registration-email"
          label="Email address"
          variant="outlined"
          value={userEmail}
          onChange={(event) => {
            setUserEmail(event.target.value);
            setEmailExists("");
            emailRef.current = event.target.value;
          }}
          required
          autoComplete="email"
        />

        {emailExists && (
          <div
            className="mw-alert mw-alert-danger"
            style={{ flexDirection: "column", alignItems: "flex-start", gap: "6px" }}
          >
            <span>{emailExists}</span>
            <button type="button" onClick={switchToLogin} style={switchLinkStyle}>
              Already have an account? Log in instead →
            </button>
          </div>
        )}

        <TextField
          id="registration-username"
          label="Username"
          variant="outlined"
          value={userUsername}
          onChange={(event) => {
            setUserUsername(event.target.value);
            usernameRef.current = event.target.value;
          }}
          required
          autoComplete="username"
        />

        <TextField
          id="registration-password"
          label="Password"
          variant="outlined"
          value={userPassword}
          onChange={(event) => {
            setUserPassword(event.target.value);
            passwordRef.current = event.target.value;
          }}
          color={isPasswordValid || userPassword.length === 0 ? "primary" : "error"}
          type="password"
          required
          autoComplete="new-password"
        />

        <p className="mw-caption">
          Password must include at least 8 characters, 1 letter, 1 number, and 1 special character.
        </p>

        {registrationError && (
          <div className="mw-alert mw-alert-danger">{registrationError}</div>
        )}

        <button type="submit" className="mw-btn mw-btn-primary w-full">
          Create Account
        </button>

        <p style={{ textAlign: "center", fontSize: "0.875rem", color: "var(--color-text-secondary)" }}>
          Already have an account?{" "}
          <button type="button" onClick={switchToLogin} style={switchLinkStyle}>
            Log in
          </button>
        </p>

        <div className="mw-auth-divider">
          <span />
          <p>or continue with</p>
          <span />
        </div>

        <SignIn />
      </form>
    </div>
  );
};

const switchLinkStyle = {
  background: "none",
  border: "none",
  color: "var(--color-primary)",
  fontWeight: 600,
  fontSize: "0.875rem",
  cursor: "pointer",
  padding: 0,
  textDecoration: "underline",
};

export default RegisterForm;
