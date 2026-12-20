
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/Profile.jpg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineTwitter,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row className="align-items-center">
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              ABOUT <span className="blue"> ME</span>
            </h1>

            <p className="home-about-body">
              I'm <span className="blue">Oga Gospel Oligwu</span>,
              a Full-Stack Software Engineer with a background in
              Mechatronics Engineering.
              <br />
              <br />

              I build practical web applications across the
              frontend and backend, working with technologies
              such as React, Vue, Node.js, Express, and databases.
              <br />
              <br />

              From business platforms and digital marketplaces
              to real-time applications that connect software
              with hardware, I enjoy turning ideas into functional
              products and solving real-world engineering problems.
              <br />
              <br />

              My interests include software architecture,
              system design, fintech, and embedded systems.
            </p>
          </Col>

          <Col md={4} className="myAvtar">
            <Tilt>
              <img
                src={myImg}
                style={{ width: "18em", borderRadius: "50%" }}
                className="img-fluid"
                alt="Oga Gospel Oligwu"
              />
            </Tilt>
          </Col>
        </Row>

        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="blue">connect</span>{" "}
              with me.
            </p>

            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Devstein1365"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="icon-colour home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://x.com/Devstein1365"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                  className="icon-colour home-social-icons"
                >
                  <AiOutlineTwitter />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/gospel-ogah-3342a5296/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="icon-colour home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
