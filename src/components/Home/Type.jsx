
import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Full-Stack Software Engineer",
          "Frontend Developer",
          "Backend Developer",
          "Building Practical Software",
          "Mechatronics Engineering Student",
        ],
        autoStart: true,
        loop: true,
        delay: 60,
        deleteSpeed: 35,
        pauseFor: 1800,
      }}
    />
  );
}

export default Type;
