"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Open Source" },
  { id: "education", label: "Education & Awards" },
];

export function Navigation() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const update = () => {
      let current = "about";

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = section.id;
        }
      }

      if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 20
      ) {
        current = "education";
      }

      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav className="navigation" aria-label="Page sections">
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          aria-current={active === section.id ? "location" : undefined}
          className={active === section.id ? "active" : ""}
        >
          <span />
          {section.label}
        </a>
      ))}
    </nav>
  );
}
