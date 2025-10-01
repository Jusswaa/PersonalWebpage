import React from "react";
import styles from "./PersonalInfo.module.css";
import profileImg from "../Assets/ProfileImg.jpg";


import fbLogo from "../Assets/facebook.png";
import linkedinLogo from "../Assets/linkedin.png";
import githubLogo from "../Assets/github.png";

export default function PersonalInfo() {
  return (
    <section className={styles.card}>
      <img
        src={profileImg}
        alt="Profile"
        className={styles.profileImg}
      />
      <h2 className={styles.name}>Rigodon, Josua F.</h2>
      <p className={styles.title}>Programmer</p>
      <p className={styles.subtitle}>Passionate about Game Development</p>
      <p className={styles.contact}>
        <strong>Email:</strong> josua.rigodon@gmail.com <br />
        <strong>Location:</strong> Cabuyao, Laguna PH
      </p>

      <div className={styles.socials}>
        <a href="https://www.facebook.com/dundun.17XD/" target="_blank" rel="noreferrer">
          <img src={fbLogo} alt="Facebook" title="Facebook" />
        </a>
        <a href="https://www.linkedin.com/in/josua-rigodon-33175a293/" target="_blank" rel="noreferrer">
          <img src={linkedinLogo} alt="LinkedIn" title="LinkedIn" />
        </a>
        <a href="https://github.com/Jusswaa" target="_blank" rel="noreferrer">
          <img src={githubLogo} alt="GitHub" title="GitHub" />
        </a>
      </div>
    </section>
  );
}
