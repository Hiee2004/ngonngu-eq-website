import Belief from "../components/sections/about/Belief";
import CoreValues from "../components/sections/about/CoreValues";
import Method from "../components/sections/about/Method";
import Hero from "../components/sections/Hero";
import Teachers from "../components/sections/Teachers";

// Trang "Về chúng tôi" (/gioi-thieu)
export default function About() {
  return (
    <>
      <Hero />
      <CoreValues />
      <Method />
      <Belief />
      <Teachers centered />
    </>
  );
}
