import React from "react";
import styles from "./Skills.module.css";

// Import hard skill logos
import reactLogo from "../Assets/react.png";
import javaLogo from "../Assets/java.png";
import csharpLogo from "../Assets/c-sharp.png";
import phpLogo from "../Assets/php.png";
import jsLogo from "../Assets/java-script.png";
import mysqlLogo from "../Assets/mysql-database.png";
import gamemakerLogo from "../Assets/Gamemaker.png";

function Skills() {
  return (
    <div className={styles.skills}>
      <h2 className={styles.title}>Skills</h2>

      {/* Hard Skills Section */}
      <h3 className={styles.subTitle}>Hard Skills</h3>
      <div className={styles.skillGrid}>
        <img src={reactLogo} alt="React" title="React" />
        <img src={javaLogo} alt="Java" title="Java" />
        <img src={csharpLogo} alt="C#" title="C#" />
        <img src={phpLogo} alt="PHP" title="PHP" />
        <img src={jsLogo} alt="JavaScript" title="JavaScript" />
        <img src={mysqlLogo} alt="MySQL" title="MySQL" />
        <img src={gamemakerLogo} alt="GameMaker" title="GameMaker" />
      </div>

      {/* Soft Skills Section */}
      <h3 className={styles.subTitle}>Soft Skills</h3>
      <ul className={styles.softSkills}>
        <li>Problem Solving</li>
        <li>Teamwork</li>
        <li>Adaptability</li>
        <li>Communication</li>
        <li>Creativity</li>
      </ul>
    </div>
  );
}

export default Skills;
