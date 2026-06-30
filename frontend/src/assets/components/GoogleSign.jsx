import { useEffect, useRef, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { useGlobalContext } from "./Context";

const SignIn = () => {
  const { emailRef, submitLogin, usernameRef, passwordRef, submitRegistration } =
    useGlobalContext();
  const [status, setStatus] = useState("");
  const userObject = useRef({});

  const handleCallback = async (response, event) => {
    setStatus("");
    userObject.current = jwtDecode(response.credential);

    usernameRef.current = userObject.current.name;
    emailRef.current = userObject.current.email;
    passwordRef.current = response.credential.slice(0, 8);

    try {
      const fetchResponse = await fetch(
        `http://127.0.0.1:8000/check_email?email=${encodeURIComponent(emailRef.current)}`
      );
      const data = await fetchResponse.json();

      if (data.email_exists) {
        submitLogin(event);
      } else {
        submitRegistration(event);
      }
    } catch {
      setStatus("Google sign-in is unavailable right now.");
    }
  };

  useEffect(() => {
    const initializeGoogleSignIn = () => {
      if (!window.google?.accounts) {
        setStatus("Google sign-in is not configured.");
        return;
      }

      window.google.accounts.id.initialize({
        client_id: "your-client-id-here-from-google-developer-account",
        callback: (response) => handleCallback(response, null),
      });

      const signInDiv = document.getElementById("signInDiv");
      if (signInDiv) {
        window.google.accounts.id.renderButton(signInDiv, {
          theme: "outline",
          size: "large",
          width: "100%",
        });
      }
    };

    if (window.google) {
      initializeGoogleSignIn();
      return undefined;
    }

    const timer = setTimeout(initializeGoogleSignIn, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mw-google-signin">
      <div id="signInDiv" />
      {status && <p className="mw-caption">{status}</p>}
    </div>
  );
};

export default SignIn;
