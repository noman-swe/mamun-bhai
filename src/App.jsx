import { useState } from "react";
import siteDataJson from "../src/data/data.json";
import Navbar from "./components/Layout/Navbar";
import Hero from "./components/Pages/Hero";
import About from "./components/Pages/About";
import Timeline from "./components/Pages/Timeline";
import Activities from "./components/Pages/Activities";
import Vision from "./components/Pages/Vision";
import Blog from "./components/Pages/Blog";
import { Gallery } from "./components/Pages/Gallery";
import Contact from "./components/Pages/Contact";
import Footer from "./components/Layout/Footer";

const App = () => {
  const [siteData] = useState(siteDataJson);
  console.log(siteData);
  if (!siteData) return null;

  return (
    <div className="w-full bg-white overflow-x-hidden">
      <Navbar brand={siteData.brand} navigation={siteData.navigation} />
      <Hero hero={siteData.hero} />
      <About about={siteData.about} />
      <Timeline timeline={siteData.timeline} />
      <Activities activities={siteData.activities} />
      <Vision visionItems={siteData.visionItems} />
      <Blog blogPosts={siteData.blogPosts} />
      <Gallery gallery={siteData.gallery} />
      <Contact contact={siteData.contact} />
      <Footer />
    </div>
  );
};

export default App;
