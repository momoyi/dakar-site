import About from "./sections/About";
import Exhibits from "./sections/Exhibits";
import Hero from "./sections/Hero";
import Newsletter from "./sections/Newsletter";
import Programme from "./sections/Programme";
import Speakers from "./sections/Speakers";
import Sponsors from "./sections/Sponsors";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Programme />
      <Sponsors />
      <Exhibits />
      <Speakers />
      <Newsletter />
    </>
  );
}
