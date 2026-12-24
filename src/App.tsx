import { useEffect } from 'react';
import { AppProvider } from '@/context/AppContext';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Specialties } from '@/components/Specialties';
import { About } from '@/components/About';
import { MenuPreview } from '@/components/Menu';
import { Facilities, WhyChoose } from '@/components/Facilities';
import { GalleryPreview } from '@/components/Gallery';
import { FAQ } from '@/components/FAQ';
import { Reviews } from '@/components/Reviews';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { MenuPage } from '@/components/MenuPage';
import { GalleryPage } from '@/components/GalleryPage';
import { PageHeader } from '@/components/PageHeader';
import { FloatingWhatsApp } from '@/components/WhatsAppButton';
import { useReveal } from '@/hooks/useReveal';
import { useApp } from '@/context/AppContext';
import { useHashRoute, type Page as RoutePage } from '@/hooks/useHashRoute';

const seoMeta: Record<RoutePage, { path: string; titleMr: string; titleEn: string; descMr: string; descEn: string }> = {
  home: {
    path: '/',
    titleMr: 'हॉटेल जिव्हाळा | काशीळ, पाली रोड व शिरगाव फाटा जवळ उत्तम फॅमिली रेस्टॉरंट',
    titleEn: 'Hotel Jivhala | Best Family Restaurant & Hotel Near Kashil, Pali & Kashil Pali Road',
    descMr: 'काशीळ, पाली आणि शिरगाव फाटा (ता. कराड) जवळ चुलीवरचं अस्सल घरगुती जेवण व फॅमिली रेस्टॉरंट – व्हेज, चिकन, मटण, गावरान व फिश थाळी.',
    descEn: 'Best hotel & family restaurant near Kashil, Pali, and Shirgaon Fata on Kashil Pali Road, Karad. Chulha Veg, Chicken, Mutton, Gavran & Fish Thali.',
  },
  about: {
    path: '/about',
    titleMr: 'आमच्याबद्दल | हॉटेल जिव्हाळा – फॅमिली रेस्टॉरंट, कराड',
    titleEn: 'About Us | Hotel Jivhala Family Restaurant, Karad',
    descMr: 'हॉटेल जिव्हाळाची गोष्ट – चुलीवरची भाकरी, गावरान मसाले आणि घरगुती आपुलकीची सेवा.',
    descEn: 'The story of Hotel Jivhala – wood-fired bhakri, gavran spices and heartfelt family hospitality.',
  },
  menu: {
    path: '/menu',
    titleMr: 'मेनू व दर | हॉटेल जिव्हाळा – व्हेज, चिकन, मटण, गावरान व फिश थाळी',
    titleEn: 'Menu & Prices | Hotel Jivhala – Veg, Chicken, Mutton, Gavran & Fish Thali',
    descMr: 'हॉटेल जिव्हाळा संपूर्ण मेनू व दर – व्हेज थाळी ₹150, चिकन थाळी ₹180, मटण थाळी ₹300, गावरान थाळी ₹350, बिर्याणी व गावरान कोंबडा.',
    descEn: 'Full menu and rates at Hotel Jivhala – Veg Thali ₹150, Chicken Thali ₹180, Mutton Thali ₹300, Gavran Thali ₹350, Biryani & Fry Plates.',
  },
  facilities: {
    path: '/facilities',
    titleMr: 'सुविधा | हॉटेल जिव्हाळा – पार्किंग, फॅमिली हॉल, शेकोटी व चूल',
    titleEn: 'Facilities | Hotel Jivhala – Parking, Family Hall, Bonfire & Chulha',
    descMr: 'प्रशस्त पार्किंग, मोकळी व आतील फॅमिली बैठक व्यवस्था, स्वच्छ प्रसाधनगृह आणि संध्याकाळी शेकोटीची सोय.',
    descEn: 'Spacious parking, indoor & open-air family seating, clean washrooms, handwash station and evening bonfire.',
  },
  gallery: {
    path: '/gallery',
    titleMr: 'गॅलरी | हॉटेल जिव्हाळा – शिरगाव फाटा, कराड',
    titleEn: 'Gallery | Hotel Jivhala – Shirgaon Fata, Karad',
    descMr: 'हॉटेल जिव्हाळाचे खरे फोटो – परिसर, चुलीवरचं जेवण, बैठक व्यवस्था, पार्किंग आणि सुविधा.',
    descEn: 'Real photos of Hotel Jivhala – exterior, wood-fired chulha cooking, dining hall, parking and facilities.',
  },
  reviews: {
    path: '/',
    titleMr: 'Hotel Jivhala | हॉटेल जिव्हाळा – फॅमिली रेस्टॉरंट',
    titleEn: 'Hotel Jivhala | Family Restaurant – Karad',
    descMr: 'हॉटेल जिव्हाळा – चुलीवरचं अस्सल जेवण, शिरगाव फाटा, कराड.',
    descEn: 'Hotel Jivhala Family Restaurant – Shirgaon Fata, Karad.',
  },
  contact: {
    path: '/contact',
    titleMr: 'संपर्क व पत्ता | हॉटेल जिव्हाळा – शिरगाव फाटा, काशीळ पाली रोड, कराड',
    titleEn: 'Contact & Directions | Hotel Jivhala – Shirgaon Fata, Karad 415109',
    descMr: 'पत्ता: शिरगाव फाटा, काशीळ पाली रोड, ता. कराड, जि. सातारा – ४१५१०९. संपर्क: 9850104188 / 9145104188.',
    descEn: 'Address: Shirgaon Fata, Kashil Pali Road, Karad, Satara 415109. Call: 9850104188 / 9145104188.',
  },
};

function HomePage() {
  return (
    <>
      <Hero />
      <Specialties />
      <About />
      <MenuPreview />
      <WhyChoose />
      <GalleryPreview />
      <FAQ />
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
  const { lang } = useApp();
  useReveal(page);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const meta = seoMeta[page];
    document.documentElement.lang = lang;
    document.title = lang === 'mr' ? meta.titleMr : meta.titleEn;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', lang === 'mr' ? meta.descMr : meta.descEn);

    const canonicalUrl = `https://hoteljivhala.in${meta.path}`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => {
      el.setAttribute('href', canonicalUrl);
    });
  }, [page, lang]);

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
