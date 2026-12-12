import { education } from "../data/content";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="education">
        {education.map(({ school, period, degree }) => (
          <div key={school}>
            <span className="period">{period}</span>
            <h3>{school}</h3>
            <p>{degree}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
