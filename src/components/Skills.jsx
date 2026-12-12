import { FiLayers, FiCpu, FiBarChart2, FiCode } from "react-icons/fi";
import { skillGroups } from "../data/content";
import Section from "./Section";

const icons = [FiLayers, FiCpu, FiBarChart2, FiCode];

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="skills">
        {skillGroups.map(({ title, items }, i) => {
          const Icon = icons[i];
          return (
            <div key={title}>
              <h3><Icon />{title}</h3>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
