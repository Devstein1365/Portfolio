import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Frontend Developer",
          "Software Engineer",
          "React + Node.js Developer",
          "Building for Production",
        ],
        autoStart: true,
        loop: true,
        // typeSpeed: 1,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
