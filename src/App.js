import React, { useState } from "react";
import "./index.css";

import AboutMe from "./components/AboutMe";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "bg-black text-white min-h-screen" : "bg-white text-black min-h-screen"}>
      
      {/* HEADER */}
      <header className="text-center py-10 border-b border-gray-500">
        <h1 className="text-4xl font-bold">MY PORTFOLIO</h1>

        <button
          onClick={() => setDark(!dark)}
          className="mt-4 px-4 py-2 border rounded"
        >
          Toggle Theme
        </button>
      </header>

      {/* CONTENT */}
      <main className="max-w-5xl mx-auto p-6 space-y-6">
        <AboutMe dark={dark} />
        <Education dark={dark} />
        <Experience dark={dark} />
        <Skills dark={dark} />
        <Contact dark={dark} />
      </main>
    </div>
  );
}

export default App;