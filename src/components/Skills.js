import React from "react";

const Skills = ({ dark }) => {
  return (
    <section className={dark ? "bg-white text-black p-6 rounded-xl" : "bg-black text-white p-6 rounded-xl border"}>
      <h2 className="text-2xl font-bold">Skills</h2>

      <div className="flex flex-wrap gap-2 mt-3">
        <span className="border px-3 py-1">HTML</span>
        <span className="border px-3 py-1">CSS</span>
        <span className="border px-3 py-1">JavaScript</span>
        <span className="border px-3 py-1">React</span>
        <span className="border px-3 py-1">Python</span>
        <span className="border px-3 py-1">MySQL</span>
      </div>
    </section>
  );
};

export default Skills;