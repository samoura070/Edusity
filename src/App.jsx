import { useState } from "react";
import About from "./Components/about/About";
import Campus from "./Components/campus/Campus";
import Contact from "./Components/contact/Contact";
import Footer from "./Components/footer/Footer";
import Hero from "./Components/hero/Hero";
import NavBar from "./Components/navBar/NavBar";
import Programs from "./Components/programs/Programs";
import Testimonials from "./Components/testimonials/Testimonials";
import Title from "./Components/title/Title";
import VideoPlayer from "./Components/videoPlayer/VideoPlayer";

function App() {
  const [play, setPlay] = useState(false);
  return (
    <div>
      <NavBar />
      <Hero />

      <Title subT="Our Program" title="What We Offer" />
      <Programs />
      <About setPlay={setPlay} />
      <Title subT="Gallery" title="Campus photos" />
      <Campus />
      <Title subT="testeimonials" title="What student says" />
      <Testimonials />
      <Title subT="contact us" title="Get in touch" />
      <Contact />
      <Footer />
      <VideoPlayer play={play} setPlay={setPlay} />
    </div>
  );
}

export default App;
