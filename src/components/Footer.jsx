import DigitalTwin from "./DigitalTwin";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import { links, site } from "../data/content";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Let’s talk<span>.</span></h2>
        <div className="contact-links">
          <a className="email" href={"mailto:" + links.email}>{links.email} <FiArrowUpRight /></a>
          <DigitalTwin />
        </div>
        <div className="end">
          <span suppressHydrationWarning>© {new Date().getFullYear()} {site.name}</span>
          <SocialLinks />
          <a href="#intro" className="icon" aria-label="Back to top"><FiArrowUp /></a>
        </div>
      </div>
    </footer>
  );
}
