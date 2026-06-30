import { useNavigate } from "react-router-dom";
import { useGlobalContext } from "./Context";

const LoginBtn = () => {
  const { submitLogout, update_form_btn, currentUser } = useGlobalContext();
  const navigate = useNavigate();

  if (currentUser) {
    return (
      <button
        onClick={() => {
          submitLogout();
          navigate("/");
        }}
        className="mw-btn mw-btn-danger mw-btn-sm"
      >
        Log Out
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <button
        id="form_btn"
        onClick={update_form_btn}
        className="mw-btn mw-btn-ghost mw-btn-sm"
      >
        Log In
      </button>
      <button
        onClick={() => {
          update_form_btn();
        }}
        className="mw-btn mw-btn-primary mw-btn-sm"
      >
        Get Started
      </button>
    </div>
  );
};

export default LoginBtn;

