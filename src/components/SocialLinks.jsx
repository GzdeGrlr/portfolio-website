import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FiMail } from "react-icons/fi";
import { links } from "../data/content";

export default function SocialLinks() {
  return (
    <div className="social">
      <a className="icon" href={links.github} target="_blank" rel="me noreferrer" aria-label="GitHub"><BsGithub /></a>
      <a className="icon" href={links.linkedin} target="_blank" rel="me noreferrer" aria-label="LinkedIn"><BsLinkedin /></a>
      <a className="icon" href={"mailto:" + links.email} aria-label="Email Gözde"><FiMail /></a>
    </div>
  );
}
