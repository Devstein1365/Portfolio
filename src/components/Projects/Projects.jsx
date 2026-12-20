import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import hotelImg from "../../Assets/Projects/hotel.png";
import examImg from "../../Assets/Projects/online-exam1.jpeg";
import unifyrImg from "../../Assets/Projects/unifyr.png";
import fingrmidiImg from "../../Assets/Projects/fingrmidi.png";
import learniumImg from "../../Assets/Projects/learnium.png";
import mketImg from "../../Assets/Projects/mket.png";
import wonderImg from "../../Assets/Projects/wondertix.png";
import kanbanImg from "../../Assets/Projects/kanban.jpg";
import cygenImg from "../../Assets/Projects/cygen.png";
import Particle from "../Particle";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Container>
        <Particle />
        <h1 className="project-heading">
          My Recent <strong className="blue">Works</strong>
        </h1>
        {/* <p style={{ color: "white" }}>
          Here are a few projects I've built and learned from.
        </p> */}
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>

           {/* fingrMidi */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={fingrmidiImg}
              isBlog={false}
              title="fingrMidi"
              description="A real-time MIDI chord detection and visualization application for digital piano keyboards. Uses the Web MIDI API to capture keyboard input, identify played notes and chords, and display them through an interactive 88-key piano interface."
              ghLink="https://github.com/Devstein1365/fingrMidi"
              demoLink="https://fingrmidi.vercel.app"
            />
          </Col>

           {/* Unifyr */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={unifyrImg}
              isBlog={false}
              title="Unifyr"
              description="A full-stack multi-service business platform supporting services such as printing and branding, food delivery, recruitment, real estate, wedding planning, and wellness. Includes authentication, order management, administrative dashboards, reporting, PDF invoices, and Excel exports."
              ghLink="https://github.com/Devstein1365/unifyr_frontend"
              demoLink="https://unifyr-sigma.vercel.app"
            />
          </Col>

          {/* CyGen  */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cygenImg}
              isBlog={false}
              title="CyGen Dashboard"
              description="This is a dashboard application for an ESP8266 project called CyGen. It provides a user interface to display real-time sensor data like Battery, Speed, Voltage, and Power Flow."
              ghLink="https://github.com/Devstein1365/CyGen_frontend"
              demoLink={"https://cygen13.vercel.app/"}
            />
          </Col>

          {/* Mket */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={mketImg}
              isBlog={false}
              title="Mket"
              description="A responsive student e-commerce marketplace built with React and Tailwind CSS, featuring category filtering, real-time product search, and intuitive buyer and listing workflows."
              ghLink="https://github.com/Devstein1365/MKET-Student-Market-Place-"
              demoLink={"https://mket13.vercel.app"}
            />
          </Col>

          {/* Learnium */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={learniumImg}
              isBlog={false}
              title="Learnium_Pulse"
              description="An interactive AI study and course workspace built with Vue 3 (Composition API), Pinia, Vue Router, and Tailwind CSS. Features real-time progress tracking, persistent per-lesson notes, and an AI study assistant."
              ghLink="https://github.com/Devstein1365/learnium_pulse"
              demoLink={"https://learnium-pulse.vercel.app"}
            />
          </Col>
          
          {/* wondertix  */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={wonderImg}
              isBlog={false}
              title="Wondertix"
              description="A modern ticketing platform with a clean user interface, form workflows, and responsive design, built for a large event."
              ghLink="https://github.com/Devstein1365/wondertix"
              demoLink={"https://wondertix.vercel.app"}
            />
          </Col>

          {/* Hotel Management API */}
          {/* <Col md={4} className="project-card">
            <ProjectCard
              imgPath={hotelImg}
              isBlog={false}
              title="Hotel Management API"
              description="A backend REST API built with Node.js, Express, and MongoDB. Handles user authentication, room management, availability tracking, and booking operations.Pure backend architecture."
              ghLink="https://github.com/Devstein1365/hotel-management"
              demoLink={"https://hotel-management-1-3i2q.onrender.com/"}
            />
          </Col> */}

          {/* Kanband Board  */}
          {/* <Col md={4} className="project-card">
            <ProjectCard
              imgPath={kanbanImg}
              isBlog={false}
              title="Kanban Board"
              description="A mobile-first PWA for running your personal 30-day coding sprint. Plan daily tasks, track projects, log progress, and stay consistent — all offline, no account needed."
              ghLink="https://github.com/Devstein1365/Kanban-Board"
              demoLink={"https://kanband13.vercel.app"}
            />
          </Col> */}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
