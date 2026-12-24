import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Toolkit } from './components/Toolkit';
import { Experience } from './components/Experience';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [preselectedTopic, setPreselectedTopic] = useState<string | undefined>(
    undefined
  );

  const handleInquiryTopic = (topicTitle: string) => {
    setPreselectedTopic(topicTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFF9F4] text-[#30252B]">
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Services onDiscussService={handleInquiryTopic} />
          <Toolkit />
          <Experience />
          <Portfolio onStartSimilarProject={handleInquiryTopic} />
          <Contact preselectedTopic={preselectedTopic} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
