/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Workstation from "./components/Workstation";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative bg-[#FAF9F6] text-[#16181D] antialiased">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Workstation />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
