import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Offerings from "../components/sections/Offerings";
import Services from "../components/sections/Services";
import Team from "../components/sections/Team";
import WhyUs from "../components/sections/WhyUs";
import Partners from "../components/sections/Partners";
import CallToAction from "../components/sections/CallToAction";
import Blog from "../components/sections/Blog";

export default function Home() {
  return (
    <>
        <Hero />
        <About />
        <Offerings />
        <Services />
        <Team />
        <WhyUs />
        <Partners />
        <CallToAction />
        <Blog />
    </>
  );
}
