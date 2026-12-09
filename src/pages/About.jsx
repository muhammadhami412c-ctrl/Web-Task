import { useEffect } from 'react';
import AboutHero from '../views/about/AboutHero';
import MissionAndStats from '../views/about/MissionAndStats';
import TeamSection from '../views/about/TeamSection';
import CtaBanner from '../views/shared/CtaBanner';

function About() {
  useEffect(() => {
    document.title = 'About | WebTech Studio';
  }, []);

  return (
    <>
      <AboutHero />
      <MissionAndStats />
      <TeamSection />
      <CtaBanner />
    </>
  );
}

export default About;
