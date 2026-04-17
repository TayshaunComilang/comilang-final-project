import React from "react";

const Experience = ({ dark }) => {
  return (
    <section className={dark ? "bg-white text-black p-6 rounded-xl" : "bg-black text-white p-6 rounded-xl border"}>
      <h2 className="text-2xl font-bold">Experience</h2>
      <ul className="mt-2 list-disc pl-5">
        <li>HTML/CSS Portfolio Projects</li>
        <li>Landing Pages</li>
        <li>Survey Forms</li>
        <li>Resume Website</li>
      </ul>
    </section>
  );
};

export default Experience;