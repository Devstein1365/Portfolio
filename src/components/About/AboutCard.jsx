import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
           <p style={{ textAlign: "justify" }}>
            I'm <span className="blue">Oga Gospel Oligwu</span>, a
            software engineer from{" "}
            <span className="blue">Abuja, Nigeria</span>, currently
            completing my Mechatronics Engineering degree at the
            Federal University of Technology, Minna.
            <br />
            <br />

            My journey into software development started through
            Mechatronics Engineering, where my interest in technology
            grew beyond hardware into programming and software
            engineering.
            <br />
            <br />

            I work across the full stack, building responsive
            frontend applications, backend services, REST APIs,
            and database-driven systems. My experience includes
            business applications, digital marketplaces, event
            ticketing platforms, and hardware-connected dashboards.
            <br />
            <br />

            I enjoy understanding how systems work, solving
            engineering problems, and turning ideas into functional
            software products. I'm also interested in system design,
            embedded systems, fintech, and the intersection of
            software and hardware.
            <br />
            <br />

            Outside software development, I enjoy:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Learning new technologies
            </li>
            <li className="about-activity">
              <ImPointRight /> Playing Musical Instrument
            </li>
            <li className="about-activity">
              <ImPointRight /> Teaching STEM courses
            </li>
            <li className="about-activity">
              <ImPointRight /> Sharing knowledge and collaborating with peers
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring electronics & embedded systems
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Be a mastery at your craft"{" "}
          </p>
          <footer className="blockquote-footer">Gospel</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
