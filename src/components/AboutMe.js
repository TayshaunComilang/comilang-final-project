import React from "react";

const AboutMe = ({ dark }) => {
  return (
    <section className={dark ? "bg-white text-black p-6 rounded-xl" : "bg-black text-white p-6 rounded-xl border"}>
      <h2 className="text-2xl font-bold">About Me</h2>
      <p className="mt-2">
        Hi, I am Tayshaun Comilang, a BSIT student passionate about web development and programming.
      </p>
    </section>
  );
};

export default AboutMe;