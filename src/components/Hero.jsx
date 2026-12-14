import { useEffect, useRef, useState } from "react";
import DigitalTwin from "./DigitalTwin";
import Portrait from "./Portrait";
import { FiArrowDown, FiFlag, FiGlobe, FiShuffle } from "react-icons/fi";
import { site } from "../data/content";
import SocialLinks from "./SocialLinks";

const questions = [
  "What’s your favorite Pokémon?",
  "What would you teach an AI?",
  "What’s your go-to AI tool?",
  "What’s your favorite song?",
  "What would you automate with AI?",
  "What should AI never decide?",
  "What’s your favorite game?",
  "Which game would you play with AI?",
  "What would your AI agent do?",
  "What’s your favorite book?",
  "What book would you give an AI?",
  "What would you build with AI?",
];

function byName(id) {
  return id === questions.length || id % 3 === 0;
}

function QuestionBubble({ id }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setVisible(false), 6000);
    return () => clearTimeout(timeout);
  }, []);

  if (!visible) return null;
  if (id === questions.length) {
    return (
      <span className="question-bubble question-end">
        <FiFlag aria-hidden="true" /> You’ve reached the end of the questions!
      </span>
    );
  }
  return (
    <span className="question-bubble" data-position={id % 3} data-flip={id % 6 >= 3}>
      <FiShuffle aria-hidden="true" /> {questions[id]}
    </span>
  );
}

export default function Hero() {
  const nextId = useRef(0);
  const [bubbles, setBubbles] = useState([]);

  function nextQuestion() {
    const id = nextId.current;
    nextId.current = id === questions.length ? 0 : id + 1;
    // Reuse the oldest spot after three clicks so the face and bio stay clear.
    setBubbles((current) => id === 0 || id === questions.length ? [id] : [...current.slice(-2), id]);
  }

  return (
    <section id="intro" className="wrap hero">
      <div className="intro">
        <p className="location"><FiGlobe aria-hidden="true" /> {site.location}</p>
        <div className="name-line">
          <h1>{site.name}</h1>
          <button type="button" className="question-dot" aria-label="Show another fun question"
            onClick={nextQuestion} onBlur={() => setBubbles([])}
            onKeyDown={(event) => { if (event.key === "Escape") setBubbles([]); }} />
          <span aria-live="polite">
            {bubbles.filter(byName).map((id) => <QuestionBubble key={id} id={id} />)}
          </span>
        </div>
        <p className="role">{site.role}</p>
        <p className="areas">
          {site.areas[0]} · {site.areas[1]}<span className="divider"> · </span><span>{site.areas[2]}</span>
        </p>
        <p className="summary">{site.summary}</p>
        <div className="hero-links">
          <a className="pill" href="#projects">View projects <FiArrowDown /></a>
          <DigitalTwin />
          <SocialLinks />
        </div>
      </div>
      <Portrait>
        <span aria-live="polite">
          {bubbles.filter((id) => !byName(id)).map((id) => <QuestionBubble key={id} id={id} />)}
        </span>
      </Portrait>
    </section>
  );
}
