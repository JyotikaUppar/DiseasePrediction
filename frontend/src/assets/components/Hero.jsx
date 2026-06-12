import hero_img from "../img/hero-img.svg";
import Button from "@mui/material/Button";
import { useGlobalContext } from "./Context";

const Hero = () => {
  const {
    setLoginButtonClicked,
    setRegistrationToggle,
  } = useGlobalContext();

  return (
    <div className="w-4/5 hero-container pt-10 lg:pt-0 flex flex-col lg:flex-row items-center justify-between">
      <div className="hero flex flex-col text-center md:text-left">
        <div className="hero-text text-4xl lg:text-5xl mb-4 md:mb-6">
          Your Healthcare, Simplified
        </div>

        <div className="hero-stanza text-lg lg:text-lg flex text-center md:text-left">
          Experience optimal health with simplified solutions, just
          a click away!
        </div>

        <div className="hero-btn-container flex justify-center md:justify-start gap-4 mt-6">
          <Button
            variant="outlined"
            color="primary"
            className="hover:scale-105 w-28 h-12 hover:transition-all"
            onClick={() => {
              setRegistrationToggle(true);
              setLoginButtonClicked(true);
            }}
          >
            Join Us!
          </Button>

          <Button
            variant="outlined"
            color="success"
            className="hover:scale-105 h-12 hover:transition-all"
            onClick={() => {
              setLoginButtonClicked(true);
              setRegistrationToggle(false);
            }}
          >
            Already a member?
          </Button>
        </div>
      </div>

      <div className="img-wrapper w-80 sm:w-96 lg:w-1/2 flex">
        <img
          src={hero_img}
          alt="hero-image"
          className="block w-full h-auto"
        />
      </div>
    </div>
  );
};

export default Hero;