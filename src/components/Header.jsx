import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { navItems, site } from "../data/content";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("intro");
  const trigger = useRef(null);

  useEffect(() => {
    const sections = navItems.map(({ id }) => document.getElementById(id));
    const update = () => {
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.35);
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      setActive(bottom ? "education" : current?.id ?? "intro");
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
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          trigger.current.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a className="logo" href="#intro" aria-label={site.name + " home"} onClick={() => setOpen(false)}>
          {site.initials[0]}<span>.</span>{site.initials[1]}
        </a>
        <button ref={trigger} className="menu icon" aria-expanded={open} aria-controls="navigation"
          aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav aria-label="Main" id="navigation" className={open ? "open" : ""}>
          {navItems.map(({ id, label }) => (
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="actions">
          <ThemeToggle />
          <a className="pill talk" href="#contact" onClick={() => setOpen(false)}>
            Let’s talk <FiArrowUpRight />
          </a>
        </div>
      </div>
    </header>
  );
}
