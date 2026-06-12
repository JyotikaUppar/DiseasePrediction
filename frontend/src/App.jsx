import "./App.css";
import React from "react";
import Header from "./assets/components/Header";
import Main from "./assets/components/main";
import Footer from "./assets/components/Footer";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./assets/components/Dashboard";
import ContactDoctor from "./assets/components/ContactDoctor";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/contactdoctor"
          element={<ContactDoctor />}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;