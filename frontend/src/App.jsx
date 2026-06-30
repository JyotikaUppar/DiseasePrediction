import "./App.css";
import Header from "./assets/components/Header";
import Main from "./assets/components/main";
import Footer from "./assets/components/footer";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./assets/components/Dashboard";
import ContactDoctor from "./assets/components/ContactDoctor";
import ErrorBoundary from "./assets/components/ErrorBoundary";
import DpWindow from "./assets/components/dpwindow";
import About from "./assets/components/about";
import Modal from "./assets/components/Modal";

const PlaceholderPage = ({ eyebrow, title, description }) => (
  <main className="mw-page">
    <section className="mw-page-hero">
      <div className="mw-container mw-page-hero__inner">
        <span className="mw-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
    <Modal />
  </main>
);

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/disease-predictor" element={<DpWindow />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/doctors" element={<ContactDoctor />} />
          <Route path="/contactdoctor" element={<ContactDoctor />} />
          <Route
            path="/medicines"
            element={
              <PlaceholderPage
                eyebrow="Medicines"
                title="Medicine Guidance Coming Soon"
                description="A consistent medication tracker and reminder workflow is planned for MediWare. Your current dashboard and predictor features remain available."
              />
            }
          />
          <Route
            path="/about"
            element={
              <main className="mw-page">
                <About />
                <Modal />
              </main>
            }
          />
          <Route
            path="/contact"
            element={
              <PlaceholderPage
                eyebrow="Contact"
                title="Talk to MediWare Support"
                description="For clinical concerns, consult a qualified healthcare professional. For product support, use the doctor discovery workflow or sign in to manage your profile."
              />
            }
          />
        </Routes>
        <Footer />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
