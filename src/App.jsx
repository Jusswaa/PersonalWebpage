import React from "react";
import PersonalInfo from "./PersonalWebPage/PersonalInfo/PersonalInfo";
import Skills from "./PersonalWebPage/Skills/Skills";
import "./App.css";

function App() {
  return (
    <div className="app-background">
      <div className="overlay">
        <PersonalInfo />
        <Skills />
      </div>
    </div>
  );
}

export default App;
