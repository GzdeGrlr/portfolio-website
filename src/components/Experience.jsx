import { FiPlus } from "react-icons/fi";
import { experience } from "../data/content";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((job) => (
        <details key={job.company}>
          <summary>
            <span className="period">{job.period}</span>
            <span className="job"><strong>{job.role}</strong>{job.company} · {job.location}</span>
            <FiPlus />
          </summary>
          <div className="job-details">
            <ul>{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            <ul className="tags">{job.tech.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </details>
      ))}
    </Section>
  );
}
