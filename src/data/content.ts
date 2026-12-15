// ============================================================
// Hotel Jivhala – Site content. Edit everything here.
// Every text field can have `mr` (Marathi) and `en` (English).
// ============================================================

export type Lang = 'mr' | 'en';
export type Bi = { mr: string; en: string };
export const bi = (t: Bi, lang: Lang) => t[lang];

export const site = {
  name: 'Hotel Jivhala',
  nameMr: 'हॉटेल जिव्हाळा',
  proprietor: {
    mr: 'प्रोप्रा. श्री. विजय यादव (बापू)',
    en: 'Prop. Shri. Vijay Yadav (Bapu)',
  },
  tagline: {
    mr: 'घरगुती जेवणाची उत्तम चव...',
    en: 'The finest taste of homestyle food...',
  },
  brandMessage: {
    mr: 'हॉटेल जिव्हाळा – स्वाद आपुलकीचा, जिव्हाळा मनाचा!',
    en: 'Hotel Jivhala – Taste of affection, warmth of the heart!',
  },
  specialNote: {
    mr: 'गावरान कोंबडा तयार करून मिळेल · थाळीत भाकरी आणि चपाती दोन्ही मिळतील.',
    en: 'Gavran country chicken prepared to order · Both Bhakri & Chapati served in Thali.',
  },
  phone: '+919850104188',
  phoneDisplay: '9850104188 / 9145104188',
  secondaryPhone: '+919145104188',
  whatsapp: '919850104188',
  whatsappMessage: {
    mr: 'नमस्कार! मला हॉटेल जिव्हाळ्याच्या मेनू आणि थाळी सिस्टीमबद्दल माहिती हवी आहे.',
    en: 'Hello! I would like more information about Hotel Jivhala menu and thali system.',
  },
  address: 'Shirgaon Fata, Kashil Pali Road, Taluka Karad, District Satara, Maharashtra – 415109',
  addressMr: 'शिरगाव फाटा, काशीळ पाली रोड, तालुका कराड, जिल्हा सातारा, महाराष्ट्र – ४१५१०९',
  mapQuery: 'Hotel Jivhala Shirgaon Fata Kashil Pali Road Karad Satara 415109',
  hours: [
    { days: { mr: 'सोम – शुक्र', en: 'Mon – Fri' }, time: { mr: 'सकाळी ८ ते रात्री १०', en: '8 AM – 10 PM' } },
    { days: { mr: 'शनि – रवि', en: 'Sat – Sun' }, time: { mr: 'सकाळी ७ ते रात्री ११', en: '7 AM – 11 PM' } },
  ],
  googleReviewUrl: 'https://g.page/r/your-google-review-link/review',
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
  },
};

export const waLink = (lang: Lang = 'mr', message?: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message ?? site.whatsappMessage[lang])}`;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
export const mapDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`;

export const navLinks: { label: Bi; href: string }[] = [
  { label: { mr: 'मुख्यपृष्ठ', en: 'Home' }, href: '#/' },
  { label: { mr: 'आमच्याबद्दल', en: 'About Us' }, href: '#/about' },
  { label: { mr: 'मेनू', en: 'Menu' }, href: '#/menu' },
  { label: { mr: 'सुविधा', en: 'Facilities' }, href: '#/facilities' },
  { label: { mr: 'गॅलरी', en: 'Gallery' }, href: '#/gallery' },
  { label: { mr: 'प्रतिसाद', en: 'Reviews' }, href: '#/reviews' },
  { label: { mr: 'संपर्क', en: 'Contact' }, href: '#/contact' },
];

// ------------------------- Popular Dishes (Thali System) -------------------------

export type Specialty = {
  name: Bi;
  description: Bi;
  price?: string;
  image: string;
  tag?: Bi;
};

export const specialties: Specialty[] = [
  {
    name: { mr: 'मटण थाळी', en: 'Mutton Thali' },
    description: {
      mr: 'गावरान मसाल्यांचा मटण रस्सा, सुक्का मटण, भाकरी व चपाती दोन्ही, भात आणि कोशिंबीर.',
      en: 'Gavran-spiced mutton rassa, sukka mutton, both bhakri & chapati, rice and koshimbir.',
    },
    image: '/images/mutton-thali.jpg',
    tag: { mr: 'सर्वाधिक लोकप्रिय', en: 'Most Popular' },
  },
  {
    name: { mr: 'चिकन थाळी', en: 'Chicken Thali' },
    description: {
      mr: 'कोथिंबीर-कांद्याच्या वाटणातला चिकन रस्सा, भाकरी व चपाती दोन्ही, भात आणि कोशिंबीर.',
      en: 'Homestyle chicken rassa, both bhakri & chapati, steamed rice and koshimbir.',
    },
    image: '/images/chicken-thali.jpg',
    tag: { mr: 'खास', en: 'Special' },
  },
  {
    name: { mr: 'स्पेशल व्हेज थाळी', en: 'Special Veg Thali' },
    description: {
      mr: 'वरण-भात, दोन भाज्या, भाकरी व चपाती दोन्ही, लोणचं, पापड आणि गोड पदार्थ.',
      en: 'Varan-bhat, two veg curries, both bhakri & chapati, pickle, papad and sweet.',
    },
    image: '/images/veg-thali.jpg',
    tag: { mr: 'घरगुती', en: 'Homestyle' },
  },
  {
    name: { mr: 'फिश थाळी', en: 'Fish Thali' },
    description: {
      mr: 'गावरान मासे करी, तळलेला मासा, भाकरी व चपाती दोन्ही, भात आणि सोलकढी.',
      en: 'Traditional fish curry, crispy fried fish, both bhakri & chapati, rice and solkadhi.',
    },
    image: '/images/fish-fry.jpg',
  },
  {
    name: { mr: 'गावरान कोंबडा', en: 'Gavran Kombda' },
    description: {
      mr: 'खास ऑर्डरप्रमाणे ताजा गावरान कोंबडा घरगुती मसाल्यात तयार करून मिळेल.',
      en: 'Fresh country chicken (Gavran Kombda) cooked to order in traditional spices.',
    },
    image: '/images/chulformakingrassa.jpeg',
    tag: { mr: 'ऑर्डरप्रमाणे', en: 'Made to Order' },
  },
];

// ------------------------- Full Menu -------------------------

export type MenuItem = {
  name: Bi;
  description: Bi;
  price?: string;
  image: string;
  tag?: Bi;
};

export type MenuCategory = {
  id: string;
  label: Bi;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: 'thali',
    label: { mr: 'थाली सिस्टीम', en: 'Thali System' },
    items: [
      {
        name: { mr: 'मटण थाळी', en: 'Mutton Thali' },
        description: {
          mr: 'गावरान मटण रस्सा, मटण सुक्का, चुलीवरची भाकरी आणि चपाती दोन्ही, भात व कोशिंबीर.',
          en: 'Gavran mutton rassa, mutton sukka, both chulha bhakri & chapati, rice and koshimbir.',
        },
        image: '/images/mutton-thali.jpg',
        tag: { mr: 'सर्वाधिक लोकप्रिय', en: 'Most Popular' },
      },
      {
        name: { mr: 'चिकन थाळी', en: 'Chicken Thali' },
        description: {
          mr: 'चिकन रस्सा, चिकन सुक्का, चुलीवरची भाकरी आणि चपाती दोन्ही, भात व कोशिंबीर.',
          en: 'Chicken rassa, chicken sukka, both chulha bhakri & chapati, rice and koshimbir.',
        },
        image: '/images/chicken-thali.jpg',
        tag: { mr: 'लोकप्रिय', en: 'Popular' },
      },
      {
        name: { mr: 'फिश थाळी', en: 'Fish Thali' },
        description: {
          mr: 'मासे करी, कुरकुरीत फिश फ्राय, भाकरी आणि चपाती दोन्ही, भात व लिंबू-कांदा.',
          en: 'Fish curry, crispy fish fry, both bhakri & chapati, steamed rice and salad.',
        },
        image: '/images/fish-fry.jpg',
      },
      {
        name: { mr: 'स्पेशल व्हेज थाळी', en: 'Special Veg Thali' },
        description: {
          mr: 'दोन घरगुती भाज्या, वरण-भात, भाकरी आणि चपाती दोन्ही, लोणचं, पापड व गोड.',
          en: 'Two homestyle veg curries, varan-bhat, both bhakri & chapati, pickle, papad and sweet.',
        },
        image: '/images/veg-thali.jpg',
        tag: { mr: 'खास', en: 'Special' },
      },
      {
        name: { mr: 'व्हेज थाळी', en: 'Veg Thali' },
        description: {
          mr: 'वरण-भात, भाजी, चपाती/भाकरी, लोणचं, पापड आणि गोड पदार्थ.',
          en: 'Varan-bhat, veg curry, chapati/bhakri, pickle, papad and sweet.',
        },
        image: '/images/veg-thali.jpg',
      },
    ],
  },
  {
    id: 'biryani',
    label: { mr: 'बिर्याणी', en: 'Biryani' },
    items: [
      {
        name: { mr: 'बिर्याणी', en: 'Biryani' },
        description: {
          mr: 'बासमती तांदळात घरगुती मसाल्यांची दम दिलेली सुगंधी बिर्याणी.',
          en: 'Aromatic basmati dum biryani slow-cooked with homestyle spices.',
        },
        image: '/images/biryaniimage.png',
        tag: { mr: 'लोकप्रिय', en: 'Popular' },
      },
    ],
  },
  {
    id: 'special',
    label: { mr: 'खास ऑर्डरप्रमाणे', en: 'Prepared to Order' },
    items: [
      {
        name: { mr: 'गावरान कोंबडा बनवून मिळेल', en: 'Gavran Kombda (Prepared to Order)' },
        description: {
          mr: 'चुलीवर ताज्या गावरान मसाल्यात गावरान कोंबडा खास ऑर्डरप्रमाणे बनवून मिळेल.',
          en: 'Fresh country chicken (Gavran Kombda) cooked to order over wood-fired chulha.',
        },
        image: '/images/chulformakingrassa.jpeg',
        tag: { mr: 'खास आकर्षण', en: 'House Special' },
      },
    ],
  },
];

// ------------------------- Facilities -------------------------

export type Facility = {
  icon: 'users' | 'car' | 'shield' | 'leaf' | 'usersRound' | 'shoppingBag';
  title: Bi;
  text: Bi;
  image?: string;
};

export const facilities: Facility[] = [
  {
    icon: 'users',
    title: { mr: 'मोकळी बाहेरील बैठक व्यवस्था', en: 'Outdoor Open-Air Seating' },
    text: {
      mr: 'झाडांच्या सान्निध्यात मोकळ्या हवेत निसर्गरम्य परिसरात बसण्याची उत्तम सोय.',
      en: 'Open-air tables amidst greenery and fresh breeze.',
    },
    image: '/images/hoteloutsidechairandtable.jpeg',
  },
  {
    icon: 'usersRound',
    title: { mr: 'स्वच्छ आतील फॅमिली हॉल', en: 'Clean Indoor Family Hall' },
    text: {
      mr: 'कुटुंबासोबत निवांत जेवणासाठी स्वच्छ, प्रशस्त आणि आरामदायी आतील बैठक व्यवस्था.',
      en: 'Clean, comfortable indoor dining hall for families.',
    },
    image: '/images/hotelinterior.jpeg',
  },
  {
    icon: 'car',
    title: { mr: 'प्रशस्त पार्किंग सुविधा', en: 'Spacious Parking' },
    text: {
      mr: 'दुचाकी आणि चारचाकी वाहनांसाठी सुरक्षित व प्रशस्त पार्किंगची जागा.',
      en: 'Safe and spacious walled parking for bikes and cars.',
    },
    image: '/images/parking1.jpeg',
  },
  {
    icon: 'leaf',
    title: { mr: 'चुलीवरचं अस्सल जेवण', en: 'Wood-Fired Chulha Cooking' },
    text: {
      mr: 'लाकडी चुलीवर ताजी भाकरी आणि गावरान रस्सा पारंपरिक पद्धतीने शिजवला जातो.',
      en: 'Fresh bhakri and gavran rassa cooked traditionally over a wood-fired chulha.',
    },
    image: '/images/chulformakingrassa.jpeg',
  },
  {
    icon: 'shield',
    title: { mr: 'स्वच्छ प्रसाधनगृह', en: 'Clean Washroom' },
    text: {
      mr: 'प्रवाशांसाठी आणि कुटुंबांसाठी स्वच्छ व नीटनेटके प्रसाधनगृह उपलब्ध.',
      en: 'Clean, well-maintained washroom facility for families and travellers.',
    },
    image: '/images/clean toilet.jpeg',
  },
  {
    icon: 'shield',
    title: { mr: 'हात धुण्याची स्वच्छ सोय', en: 'Hygienic Handwash Station' },
    text: {
      mr: 'जेवणापूर्वी व नंतर स्वच्छ हात धुण्यासाठी हँडवॉश व बेसिनची व्यवस्था.',
      en: 'Dedicated clean handwash basin with soap.',
    },
    image: '/images/washbesin.jpeg',
  },
  {
    icon: 'usersRound',
    title: { mr: 'संध्याकाळी शेकोटीची सोय', en: 'Evening Bonfire Seating' },
    text: {
      mr: 'थंडीच्या दिवसांत व संध्याकाळी कुटुंब आणि मित्रांसोबत निवांत शेकोटीचा आनंद.',
      en: 'Cozy outdoor bonfire seating for chilly evenings with family and friends.',
    },
    image: '/images/bonfire.jpeg',
  },
  {
    icon: 'shoppingBag',
    title: { mr: 'थंड पेये व मिनरल वॉटर', en: 'Chilled Cold Drinks & Water' },
    text: {
      mr: 'थंडगार कोल्ड ड्रिंक्स, सोडा, मिनरल वॉटर आणि पार्सलची सोय उपलब्ध.',
      en: 'Chilled cold drinks, soda, mineral water and parcel takeaway available.',
    },
    image: '/images/hotelfridgecoolingcolddrinks.jpeg',
  },
];

// ------------------------- Gallery -------------------------

export const galleryImages = [
  {
    src: '/images/hotelhero.jpeg',
    alt: { mr: 'हॉटेल जिव्हाळा — काशीळ पाली रोड, शिरगाव फाटा', en: 'Hotel Jivhala — Kashil Pali Road, Shirgaon Phata' },
    tall: false,
  },
  {
    src: '/images/outsidebaner.jpeg',
    alt: { mr: 'झाडाखालील हॉटेल जिव्हाळा बाहेरील फलक', en: 'Hotel Jivhala illuminated roadside board under banyan tree' },
    tall: false,
  },
  {
    src: '/images/hotelbanneroutside.jpeg',
    alt: { mr: 'रस्त्याकडील हॉटेल जिव्हाळा प्रवेशद्वार फलक', en: 'Hotel Jivhala entrance signboard' },
    tall: false,
  },
  {
    src: '/images/hoteloutsidechairandtable.jpeg',
    alt: { mr: 'निसर्गरम्य बाहेरील बैठक व्यवस्था', en: 'Open-air seating amidst greenery' },
    tall: false,
  },
  {
    src: '/images/hotelinterior.jpeg',
    alt: { mr: 'स्वच्छ व आरामदायी आतील हॉल', en: 'Clean indoor family dining hall' },
    tall: false,
  },
  {
    src: '/images/bhakriand chul.jpeg',
    alt: { mr: 'चुलीवरची ताजी ज्वारीची भाकरी', en: 'Fresh jowar bhakri on wood-fired chulha' },
    tall: false,
  },
  {
    src: '/images/chulformakingrassa.jpeg',
    alt: { mr: 'चुलीवर शिजवलेला गावरान रस्सा', en: 'Gavran rassa simmering on chulha' },
    tall: false,
  },
  {
    src: '/images/twochul.jpeg',
    alt: { mr: 'पारंपरिक चुलींची व्यवस्था', en: 'Traditional wood-fired chulha setup' },
    tall: false,
  },
  {
    src: '/images/parking1.jpeg',
    alt: { mr: 'प्रशस्त पार्किंग सुविधा', en: 'Spacious parking area' },
    tall: false,
  },
  {
    src: '/images/bonfire.jpeg',
    alt: { mr: 'संध्याकाळी शेकोटीची व्यवस्था', en: 'Evening bonfire setup' },
    tall: false,
  },
  {
    src: '/images/chatrapatimaharajframe.jpeg',
    alt: { mr: 'छत्रपती शिवाजी महाराज प्रतिमा व स्वागत कक्ष', en: 'Chhatrapati Shivaji Maharaj frame & entrance' },
    tall: false,
  },
  {
    src: '/images/washbesin.jpeg',
    alt: { mr: 'स्वच्छ हात धुण्याची सोय', en: 'Clean handwash station' },
    tall: false,
  },
  {
    src: '/images/clean toilet.jpeg',
    alt: { mr: 'स्वच्छ प्रसाधनगृह', en: 'Clean washroom facility' },
    tall: false,
  },
  {
    src: '/images/hotelfridgecoolingcolddrinks.jpeg',
    alt: { mr: 'थंड पेये व मिनरल वॉटर', en: 'Chilled cold drinks & water' },
    tall: false,
  },
  {
    src: '/images/upparview.jpeg',
    alt: { mr: 'हॉटेल जिव्हाळा निसर्गरम्य परिसर', en: 'Scenic view around Hotel Jivhala' },
    tall: false,
  },
];

// ------------------------- Why choose us -------------------------

export const highlights: { title: Bi; text: Bi }[] = [
  {
    title: { mr: 'घरगुती चव', en: 'Homestyle Taste' },
    text: {
      mr: 'प्रत्येक पदार्थ अगदी घरच्या स्वयंपाकघरातल्या चवीनं बनवला जातो.',
      en: 'Every dish is made with the taste of a home kitchen.',
    },
  },
  {
    title: { mr: 'भाकरी व चपाती दोन्ही', en: 'Bhakri & Chapati Both' },
    text: {
      mr: 'प्रत्येक थाळीत ताजी ज्वारी/बाजरी भाकरी आणि चपाती दोन्ही मिळतील.',
      en: 'Every thali includes both fresh handmade bhakri and chapati.',
    },
  },
  {
    title: { mr: 'स्वच्छ आणि निसर्गरम्य', en: 'Clean & Nature-Warm' },
    text: {
      mr: 'निसर्गरम्य, स्वच्छ आणि कुटुंबासोबत बसण्यासाठी उत्तम वातावरण.',
      en: 'A clean, nature-warm setting perfect for families.',
    },
  },
  {
    title: { mr: 'मनापासूनचा जिव्हाळा', en: 'Heartfelt Service' },
    text: {
      mr: 'स्वाद आपुलकीचा, जिव्हाळा मनाचा — प्रत्येक पाहुण्याला घरची ऊब.',
      en: 'Every guest is welcomed with genuine warmth and care.',
    },
  },
];

// ------------------------- Reviews -------------------------

export type Review = {
  name: Bi;
  rating: number;
  text: Bi;
  date: Bi;
  isPlaceholder: boolean;
};

export const reviews: Review[] = [
  {
    name: { mr: 'ग्राहक अभिप्राय १', en: 'Guest Review 1' },
    rating: 5,
    text: {
      mr: 'गावरान मटण थाळी आणि गरमागरम भाकरीची चव अगदी घरच्या जेवणासारखी आहे.',
      en: 'The gavran mutton thali and hot bhakri taste just like a home-cooked meal.',
    },
    date: { mr: 'नमुना अभिप्राय', en: 'Sample review' },
    isPlaceholder: true,
  },
  {
    name: { mr: 'ग्राहक अभिप्राय २', en: 'Guest Review 2' },
    rating: 5,
    text: {
      mr: 'कुटुंबासोबत जेवण्यासाठी शांत आणि स्वच्छ जागा. सेवा खूप आपुलकीची आहे.',
      en: 'Calm and clean place for family dining. Very warm and welcoming service.',
    },
    date: { mr: 'Google Reviews', en: 'Google Reviews' },
    isPlaceholder: true,
  },
  {
    name: { mr: 'ग्राहक अभिप्राय ३', en: 'Guest Review 3' },
    rating: 5,
    text: {
      mr: 'फिश थाळी आणि गावरान चिकन स्पेशल नक्कीच ट्राय करण्यासारखे आहेत.',
      en: 'The fish thali and gavran chicken special are definitely worth trying.',
    },
    date: { mr: 'Google Reviews', en: 'Google Reviews' },
    isPlaceholder: true,
  },
];
