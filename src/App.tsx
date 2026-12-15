import { useEffect } from 'react';
import { AppProvider } from '@/context/AppContext';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Specialties } from '@/components/Specialties';
import { About } from '@/components/About';
import { MenuPreview } from '@/components/Menu';
import { Facilities, WhyChoose } from '@/components/Facilities';
import { GalleryPreview } from '@/components/Gallery';
import { Reviews } from '@/components/Reviews';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { MenuPage } from '@/components/MenuPage';
import { GalleryPage } from '@/components/GalleryPage';
import { PageHeader } from '@/components/PageHeader';
import { FloatingWhatsApp } from '@/components/WhatsAppButton';
import { useReveal } from '@/hooks/useReveal';
import { useHashRoute } from '@/hooks/useHashRoute';

function HomePage() {
  return (
    <>
      <Hero />
      <Specialties />
      <About />
      <MenuPreview />
      <WhyChoose />
      <GalleryPreview />
      <Reviews />
      <Contact />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageHeader
        label="About Us"
        titleMr="आमच्याबद्दल"
        titleEn="About Hotel Jivhala"
        subtitleMr="चवीत घरपण, सेवेत आपुलकी आणि चुलीवरच्या जेवणाची अस्सल परंपरा."
        subtitleEn="Homestyle warmth, heartfelt care, and traditional wood-fired cooking."
      />
      <About />
      <WhyChoose />
    </>
  );
}

function FacilitiesPage() {
  return (
    <>
      <PageHeader
        label="Facilities"
        titleMr="आमच्या सुविधा"
        titleEn="Our Facilities"
        subtitleMr="कुटुंबासोबत निवांत जेवणासाठी स्वच्छ, शांत आणि हिरवंगार वातावरण."
        subtitleEn="Clean, calm, nature-surrounded dining crafted for families."
      />
      <Facilities />
      <WhyChoose />
    </>
  );
}

function ReviewsPage() {
  return (
    <>
      <PageHeader
        label="Reviews"
        titleMr="ग्राहकांचे अभिप्राय"
        titleEn="Guest Reviews"
        subtitleMr="आमच्या पाहुण्यांच्या मनातला जिव्हाळा."
        subtitleEn="Words of warmth from our guests."
      />
      <Reviews />
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        titleMr="संपर्क आणि पत्ता"
        titleEn="Contact & Directions"
        subtitleMr="शिरगाव फाटा, काशीळ पाली रोड, तालुका कराड, जिल्हा सातारा – ४१५१०९"
        subtitleEn="Shirgaon Fata, Kashil Pali Road, Taluka Karad, District Satara – 415109"
      />
      <Contact />
    </>
  );
}

function Page() {
  const { page } = useHashRoute();
  useReveal(page);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case 'about':
        return <AboutPage />;
      case 'menu':
        return <MenuPage />;
      case 'facilities':
        return <FacilitiesPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'reviews':
        return <ReviewsPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>{renderPage()}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Page />
    </AppProvider>
  );
}
