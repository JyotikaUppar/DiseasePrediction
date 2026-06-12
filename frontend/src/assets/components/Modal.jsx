import { useGlobalContext } from "./Context";
import RegisterForm from "./RegisterForm";
import LoginForm from "./Login_form";
import ModalImg from "../img/modal.svg";

const Modal = () => {
  const {
    registrationToggle,
    loginButtonClicked,
    responseCall,
  } = useGlobalContext();

  if (loginButtonClicked) {
    return (
      <>
        {responseCall && (
          <div className="fixed responseCall top-0 flex flex-col items-center justify-center w-screen h-screen z-50">
            <div>
              <div className="rounded-full h-20 w-24 animate-bounce"></div>
            </div>

            <div className="w-28 h-2 bg-teal-700 rounded-lg"></div>
          </div>
        )}

        <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center modal">
          <div className="flex justify-center items-center w-80 sm:w-auto bg-white rounded-lg shadow-lg p-6">
            <figure className="hidden xl:block w-80 z-20">
              <img
                src={ModalImg}
                alt="Modal"
                className="w-full h-auto"
              />
            </figure>

            {registrationToggle ? (
              <RegisterForm />
            ) : (
              <LoginForm />
            )}
          </div>
        </div>
      </>
    );
  }

  return null;
};

export default Modal;