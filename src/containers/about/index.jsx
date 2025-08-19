import React from "react";
import { BsInfoCircleFill } from "react-icons/bs";
import PageHeaderContent from "../../components/pageHeaderContent";
import { Animate } from "react-simple-animate";
import { SiHtml5, SiPython } from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa6";
import { TbBrandJavascript, TbBrandReact } from "react-icons/tb";

import "./styles.scss";

const personalDetails = [
  {
    label: "Name",
    value: "Sadia Yousaf",
  },
  {
    label: "Address",
    value: "Pakistan",
  },
  {
    label: "Email",
    value: "yousafsadia116@gmail.com",
  },
  {
    
  },
];

const jobSummary =
  "I’m a full-stack developer passionate about creating visually appealing and user-friendly web experiences. I build interactive frontends using React and powerful backends with Python (Flask). My focus is on seamless design, performance, and clean, maintainable code. I enjoy learning new technologies and constantly improving to deliver high-quality digital solutions.";

export default function About() {
  return (
    <section id="about" className="about" style={{ paddingTop: "80px", marginTop: "-80px" }}>
      <PageHeaderContent
        headerText="About Me"
        icon={<BsInfoCircleFill size={40} />}
      />
      <div className="about__container">
  <div className="about__content">
    <div className="about__content__personalWrapper">
      <Animate
        play
        duration={1.5}
        delay={1}
        start={{ transform: "translateX(-900px)" }}
        end={{ transform: "translateX(0px)" }}
      >
        <h3>Full-Stack Web Developer</h3>
        <p>{jobSummary}</p>
      </Animate>

      <Animate
        play
        duration={1.5}
        delay={1}
        start={{ transform: "translateX(500px)" }}
        end={{ transform: "translateX(0px)" }}
      >
        <h3 className="personalInformationHeaderText">Personal Information</h3>
        <ul>
          {personalDetails.map((item, i) => (
            <li key={i}>
              <span className="title">{item.label}</span>
              <span className="value">{item.value}</span>
            </li>
          ))}
        </ul>
      </Animate>
    </div>

    <div className="about__content__servicesWrapper">
      <Animate
        play
        duration={1.5}
        delay={1}
        start={{ transform: "translateX(600px)" }}
        end={{ transform: "translateX(0px)" }}
      >
        <div className="about__content__servicesWrapper__innerContent">
          <div><SiHtml5 size={60} color="var(--yellow-theme-main-color)" /></div>
          <div><FaCss3Alt size={60} color="var(--yellow-theme-main-color)" /></div>
          <div><TbBrandJavascript size={60} color="var(--yellow-theme-main-color)" /></div>
          <div><TbBrandReact size={60} color="var(--yellow-theme-main-color)" /></div>
          <div><SiPython size={60} color="var(--yellow-theme-main-color)" /></div>
        </div>
      </Animate>
    </div>
  </div>
</div>

    </section>
  );
}
