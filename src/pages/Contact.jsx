import { useEffect } from 'react';
import ContactHero from '../views/contact/ContactHero';
import ContactInfoCards from '../views/contact/ContactInfoCards';
import ContactFormSection from '../views/contact/ContactFormSection';

function Contact() {
  useEffect(() => {
    document.title = 'Contact | WebTech Studio';
  }, []);

  return (
    <>
      <ContactHero />
      <ContactInfoCards />
      <ContactFormSection />
    </>
  );
}

export default Contact;
