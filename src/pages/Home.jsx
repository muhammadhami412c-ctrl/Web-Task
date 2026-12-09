import { useEffect } from 'react';
import Hero from '../views/home/Hero';
import Featured from '../views/home/Featured';
import CrudManager from '../views/home/CrudManager';
import Testimonials from '../views/home/Testimonials';
import Faq from '../views/home/Faq';

function Home() {
  useEffect(() => {
    document.title = 'Home | WebTech Studio';
  }, []);

  return (
    <>
      <Hero />
      <Featured />
      <CrudManager />
      <Testimonials />
      <Faq />
    </>
  );
}

export default Home;
