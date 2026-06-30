import { useGlobalContext } from "./Context";
import RegisterForm from "./RegisterForm";
import LoginForm from "./Login_form";
import ModalImg from "../img/modal.svg";

const Modal = () => {
  const { registrationToggle, loginButtonClicked, responseCall } = useGlobalContext();

  if (!loginButtonClicked) return null;

  return (
    <>
      {responseCall && (
        <div className="mw-modal-backdrop" style={{ zIndex: 60 }} role="status">
          <div className="mw-loading-card">
            <div className="mw-spinner" />
            <p>Please wait</p>
          </div>
        </div>
      )}

      <div className="mw-modal-backdrop">
        <div className="mw-modal-card mw-modal-card-lg mw-auth-modal">
          <div className="mw-auth-illustration">
            <img src={ModalImg} alt="Healthcare account illustration" />
          </div>

          <div className="mw-auth-panel">
            {registrationToggle ? <RegisterForm /> : <LoginForm />}
          </div>
        </div>
      </div>
    </>
  );
};

export default Modal;
