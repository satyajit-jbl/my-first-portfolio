import { EducationalQualification } from "../../components/EducationalQualification";
import { Hero } from "../../components/Hero";
import { HobbyShowcase } from "../../components/HobbyShowcase";
import { Projects } from "../../components/Projects/Projects";
import { Tech } from "../../components/Tech";
import { About } from "../About/About";
import { Contact } from "../Contact/Contact";

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <EducationalQualification />
      <Projects />
      <Tech />
      <HobbyShowcase />
      <Contact />
    </div>
  );
};

export default Home;