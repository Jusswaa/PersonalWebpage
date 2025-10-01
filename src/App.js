import React from "react";
import PersonalInfo from "./PersonalWebPage/PersonalInfo/PersonalInfo";
import Skills from "./PersonalWebPage/Skills/Skills";
import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Directly render sections without navbar */}
      <section id="personal">
        <PersonalInfo />
      </section>

      <section id="skills">
        <Skills />
      </section>
    </div>
  );
}

export default App;
