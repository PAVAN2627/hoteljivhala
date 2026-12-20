import { useApp } from '@/context/AppContext';
import { bi, type Bi } from '@/data/content';

const faqs: { q: Bi; a: Bi }[] = [
  {
    q: {
      mr: 'काशीळ, पाली आणि शिरगाव फाटा जवळ उत्तम फॅमिली रेस्टॉरंट कोणते आहे?',
      en: 'Which is the best family restaurant near Kashil, Pali, and Shirgaon Fata?',
    },
    a: {
      mr: 'हॉटेल जिव्हाळा (शिरगाव फाटा, काशीळ पाली रोड, ता. कराड, जि. सातारा – ४१५१०९) हे चुलीवरच्या अस्सल घरगुती जेवणासाठी उत्तम फॅमिली रेस्टॉरंट आहे.',
      en: 'Hotel Jivhala at Shirgaon Fata, Kashil Pali Road, Karad (415109) is a trusted family restaurant serving authentic wood-fired chulha Maharashtrian meals.',
    },
  },
  {
    q: {
      mr: 'हॉटेल जिव्हाळ्यातील थाळी आणि बिर्याणीचे दर काय आहेत?',
      en: 'What are the thali and biryani prices at Hotel Jivhala?',
    },
    a: {
      mr: 'व्हेज थाळी ₹१५०, चिकन थाळी ₹१८०, फिश थाळी ₹१८०, मटण थाळी ₹३००, गावरान थाळी ₹३५०, चिकन बिर्याणी ₹४०० (फुल) / ₹२०० (हाफ) आणि मटण बिर्याणी ₹५०० (फुल) / ₹२५० (हाफ).',
      en: 'Veg Thali is ₹150, Chicken Thali ₹180, Fish Thali ₹180, Mutton Thali ₹300, Gavran Thali ₹350, Chicken Biryani ₹400/₹200 (Full/Half), and Mutton Biryani ₹500/₹250.',
    },
  },
  {
    q: {
      mr: 'थाळीमध्ये भाकरी, भात आणि रस्सा अमर्यादित मिळतो का?',
      en: 'Are bhakri, rice, and rassa unlimited in the thalis?',
    },
    a: {
      mr: 'होय, आमच्या सर्व थाळ्यांमध्ये चुलीवरची भाकरी, चपाती, भात आणि रस्सा अमर्यादित दिला जातो.',
      en: 'Yes, all thalis include unlimited wood-fired bhakri, chapati, steamed rice, and rassa.',
    },
  },
  {
    q: {
      mr: 'गावरान कोंबडा ऑर्डरप्रमाणे तयार करून मिळतो का?',
      en: 'Is Gavran Kombda available to order?',
    },
    a: {
      mr: 'होय, चुलीवर गावरान कोंबड्याचा फक्त रस्सा खास ऑर्डरप्रमाणे तयार करून मिळतो (₹१०००). भाकरी व भात स्वतंत्र घेता येतात.',
      en: 'Yes, whole Gavran Kombda rassa is prepared fresh to order on the chulha for ₹1000 (bhakri and rice are ordered separately).',
    },
  },
  {
    q: {
      mr: 'हॉटेल जिव्हाळ्याचा पत्ता, वेळ आणि संपर्क क्रमांक काय आहे?',
      en: 'What are the address, opening hours, and phone number of Hotel Jivhala?',
    },
    a: {
      mr: 'पत्ता: शिरगाव फाटा, काशीळ पाली रोड, ता. कराड, जि. सातारा – ४१५१०९. वेळ: सोम–शुक्र सकाळी ८ ते रात्री १०, शनि–रवि सकाळी ७ ते रात्री ११. संपर्क: 9850104188 / 9145104188.',
      en: 'Located at Shirgaon Fata, Kashil Pali Road, Karad, Satara 415109. Open Mon–Fri 8 AM–10 PM and Sat–Sun 7 AM–11 PM. Call 9850104188 or 9145104188.',
    },
  },
  {
    q: {
      mr: 'कुटुंबासाठी आणि प्रवाशांसाठी कोणत्या सुविधा उपलब्ध आहेत?',
      en: 'What facilities are available for families and travellers?',
    },
    a: {
      mr: 'प्रशस्त पार्किंग, मोकळी व आतील फॅमिली बैठक व्यवस्था, स्वच्छ प्रसाधनगृह, हात धुण्याची सोय, संध्याकाळी शेकोटी आणि थंड पेये उपलब्ध आहेत.',
      en: 'We offer spacious car/bike parking, indoor and open-air family seating, clean washrooms, handwash station, evening bonfire seating, and chilled drinks.',
    },
  },
];

export function FAQ() {
  const { lang } = useApp();
  return (
    <section id="faq" className="bg-cream-dark py-14 dark:bg-forest sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terra-dark dark:text-terra-light">
            {lang === 'mr' ? 'नेहमी विचारले जाणारे प्रश्न' : 'Quick Answers'}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-forest text-balance dark:text-cream sm:text-4xl">
            {lang === 'mr' ? 'हॉटेल जिव्हाळा — महत्त्वाची माहिती' : 'Frequently Asked Questions'}
          </h2>
        </div>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
          {faqs.map((item) => (
            <div
              key={item.q.en}
              className="reveal rounded-2xl border border-forest/10 bg-cream p-5 dark:border-cream/10 dark:bg-forest-dark"
            >
              <dt className="font-display text-base font-bold text-forest dark:text-cream sm:text-lg">
                {bi(item.q, lang)}
              </dt>
              <dd className="mt-2 text-xs leading-relaxed text-forest/80 dark:text-cream/75 sm:text-sm">
                {bi(item.a, lang)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
