import React from "react";

const Education = ({ dark }) => {
  return (
    <section className={dark ? "bg-white text-black p-6 rounded-xl" : "bg-black text-white p-6 rounded-xl border"}>
      <h2 className="text-2xl font-bold">Education</h2>
      <p className="mt-2">
        University of the Cordilleras — BSIT 2nd Year
      </p>
    </section>
  );
};

export default Education;