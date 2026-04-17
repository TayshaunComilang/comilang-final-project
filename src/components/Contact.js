import React, { useState } from "react";

const Contact = ({ dark }) => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent!");
    setName("");
    setMessage("");
  };

  return (
    <section className={dark ? "bg-white text-black p-6 rounded-xl" : "bg-black text-white p-6 rounded-xl border"}>
      <h2 className="text-2xl font-bold">Contact Me</h2>

      <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2">
        <input
          className="border p-2 text-black"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          className="border p-2 text-black"
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button className="border px-4 py-2 mt-2">
          Send
        </button>
      </form>
    </section>
  );
};

export default Contact;