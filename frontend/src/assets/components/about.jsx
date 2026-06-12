import PatternImage from "../img/pattern.svg";
const About = () =>{
    return (
    <div 
    id="about"
    className="w-full flex justify-center mt-10">
        <div className="about-container flex flex-col-reverse md:flex-row max-w-7xl w-full items-center justify-between px-4 gap-10">
        <div className="hero flex flex-col justify-center md:text">
        <div className="hero-text text-3xl text-center">About MedWare</div>
        <div className="hero-stanza lg:text-lg flex items-center"> Your one stop healthcare provider,our innovative solutions
            and diesases predictor offer personalized care, expert guidence and cutting-edge technology to support
            your journey to wellness. Conveinent doctor consultations, transparent pricing, and seamless appointment booking 
            make quality healthcare accessible. Wether you need a routine check-up or managing a long-term health condition, 
            we are here to support you every step of the way just one click away from your healthy life
            Experience the future of healthcare with MedWare
        </div>
            </div> 
            <div className="img-wrapper w-80 mb-5 md:w-1/3">
                <img src={PatternImage} alt="hero-img" className="blogs"/>
            </div>
        </div>
    </div>
    )
}

export default About;