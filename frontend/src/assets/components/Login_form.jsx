import { useState } from "react";
import TextField from "@mui/material/TextField";
import SignIn from "./GoogleSign";
import { useGlobalContext } from "./Context";

const LoginForm = () => {
  const [errorDisplay, setErrorDisplay] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");

  const {
    emailRef,
    passwordRef,
    submitLogin,
    closeModal,
    setRegistrationToggle,
    setLoginButtonClicked,
    errorRef,
  } = useGlobalContext();

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setErrorDisplay("");
    try {
      await submitLogin(event);
    } catch (err) {
      setErrorDisplay(
        err.response?.data?.detail || errorRef.current || "Login failed. Please try again."
      );
    }
  };

  return (
    <div>
      <div className="mw-modal-header">
        <div>
          <span className="mw-eyebrow">Welcome back</span>
          <h2>Sign in to MediWare</h2>
          <p>Continue to your predictor, dashboard, and doctor directory.</p>
        </div>
        <button onClick={closeModal} aria-label="Close sign in modal" className="mw-icon-button">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
          </svg>
        </button>
      </div>

      <form onSubmit={handleFormSubmit} className="mw-auth-form">
        <TextField
          id="login-email"
          label="Email address"
          variant="outlined"
          fullWidth
          value={userEmail}
          onChange={(event) => {
            setUserEmail(event.target.value);
            emailRef.current = event.target.value;
          }}
          required
          autoComplete="email"
        />

        <TextField
          id="login-password"
          label="Password"
          type="password"
          variant="outlined"
          fullWidth
          value={userPassword}
          onChange={(event) => {
            setUserPassword(event.target.value);
            passwordRef.current = event.target.value;
          }}
          required
          autoComplete="current-password"
        />

        {errorDisplay && <div className="mw-alert mw-alert-danger">{errorDisplay}</div>}

        <button type="submit" className="mw-btn mw-btn-primary w-full">
          Sign In
        </button>

        <div className="mw-auth-divider">
          <span />
          <p>or continue with</p>
          <span />
        </div>

        <SignIn />
      </form>

      <p className="mw-auth-switch">
        Don't have an account?{" "}
        <button
          onClick={() => {
            setRegistrationToggle(true);
            setLoginButtonClicked(true);
          }}
        >
          Sign up free
        </button>
      </p>
    </div>
  );
};

export default LoginForm;
