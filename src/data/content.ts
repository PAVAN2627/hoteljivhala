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
  address: 'Kashil Pali Road, Shirgaon Phata, Maharashtra',
  addressMr: 'काशीळ पाली रोड, शिरगाव फाटा, महाराष्ट्र',
  mapQuery: 'Hotel Jivhala Shirgaon Phata Kashil Pali Road',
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
      mr: 'कोथिंबीर-कांद्याच्या वाटणातला चिकन रस्सा, भाकरी व चपाती दोन्ही, भात आणि पापड.',
      en: 'Homestyle chicken rassa, both bhakri & chapati, steamed rice and papad.',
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
    image: '/images/fish-thali.jpg',
  },
  {
    name: { mr: 'गावरान कोंबडा', en: 'Gavran Kombda' },
    description: {
      mr: 'खास ऑर्डरप्रमाणे ताजा गावरान कोंबडा घरगुती मसाल्यात तयार करून मिळेल.',
      en: 'Fresh country chicken (Gavran Kombda) cooked to order in traditional spices.',
    },
    image: '/images/biryani.jpg',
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
        name: { mr: 'व्हेज थाळी', en: 'Veg Thali' },
        description: {
          mr: 'घरगुती भाजी, वरण-भात, भाकरी आणि चपाती दोन्ही, लोणचं व पापड.',
          en: 'Homestyle veg curry, varan-bhat, both bhakri & chapati, pickle and papad.',
        },
        image: '/images/about-kitchen.jpg',
      },
      {
        name: { mr: 'स्पेशल व्हेज थाळी', en: 'Special Veg Thali' },
        description: {
          mr: 'दोन भाज्या, वरण-भात, भाकरी आणि चपाती दोन्ही, लोणचं, पापड व गोड.',
          en: 'Two veg curries, varan-bhat, both bhakri & chapati, pickle, papad and sweet.',
        },
        image: '/images/veg-thali.jpg',
        tag: { mr: 'खास', en: 'Special' },
      },
      {
        name: { mr: 'चिकन थाळी', en: 'Chicken Thali' },
        description: {
          mr: 'चिकन रस्सा, चिकन सुक्का, भाकरी आणि चपाती दोन्ही, भात व कोशिंबीर.',
          en: 'Chicken rassa, chicken sukka, both bhakri & chapati, rice and koshimbir.',
        },
        image: '/images/chicken-thali.jpg',
        tag: { mr: 'लोकप्रिय', en: 'Popular' },
      },
      {
        name: { mr: 'मटण थाळी', en: 'Mutton Thali' },
        description: {
          mr: 'मटण रस्सा, मटण सुक्का, भाकरी आणि चपाती दोन्ही, भात व कोशिंबीर.',
          en: 'Mutton rassa, mutton sukka, both bhakri & chapati, rice and koshimbir.',
        },
        image: '/images/mutton-thali.jpg',
        tag: { mr: 'सर्वाधिक लोकप्रिय', en: 'Most Popular' },
      },
      {
        name: { mr: 'फिश थाळी', en: 'Fish Thali' },
        description: {
          mr: 'मासे करी, तळलेला मासा, भाकरी आणि चपाती दोन्ही, भात व लिंबू-कांदा.',
          en: 'Fish curry, fried fish, both bhakri & chapati, steamed rice and salad.',
        },
        image: '/images/fish-thali.jpg',
      },
    ],
  },
  {
    id: 'veg',
    label: { mr: 'व्हेज पदार्थ', en: 'Veg Dishes' },
    items: [
      {
        name: { mr: 'वरण - भात', en: 'Varan - Bhat' },
        description: {
          mr: 'साजूक तुपाची धार असलेलं गरमागरम घरगुती वरण आणि भात.',
          en: 'Comforting homestyle yellow dal and steamed rice with pure ghee.',
        },
        image: '/images/veg-thali.jpg',
      },
      {
        name: { mr: 'ताक भात', en: 'Taak Bhat' },
        description: {
          mr: 'दह्या-ताकाची फोडणी दिलेला थंडगार व पचनास हलका ताक भात.',
          en: 'Cooling buttermilk tempered rice with mustard, curry leaves and coriander.',
        },
        image: '/images/veg-thali.jpg',
      },
      {
        name: { mr: 'मसाले भात', en: 'Masale Bhat' },
        description: {
          mr: 'पारंपरिक मराठी गोडा मसाला आणि भाज्यांनी बनवलेला सुगंधी मसाले भात.',
          en: 'Traditional Maharashtrian spiced rice cooked with goda masala and vegetables.',
        },
        image: '/images/biryani.jpg',
      },
      {
        name: { mr: 'पनीर भाजी', en: 'Paneer Bhaji' },
        description: {
          mr: 'ताज्या पनीरची मसालेदार आणि घरगुती ग्रेव्हीतील स्वादिष्ट भाजी.',
          en: 'Soft paneer simmered in rich homestyle tomato-onion gravy.',
        },
        image: '/images/veg-thali.jpg',
      },
      {
        name: { mr: 'मिक्स / मिश्र भाजी', en: 'Mix Bhaji' },
        description: {
          mr: 'ताज्या हंगामी भाज्यांची घरगुती मसाल्यात परतलेली चविष्ट भाजी.',
          en: 'Seasonal mixed vegetables sautéed in homestyle spices.',
        },
        image: '/images/veg-thali.jpg',
      },
      {
        name: { mr: 'आलू मटर', en: 'Aloo Matar' },
        description: {
          mr: 'बटाटा आणि हिरव्या वाटाण्याची रसरशीत घरगुती भाजी.',
          en: 'Potatoes and green peas cooked in spiced homestyle gravy.',
        },
        image: '/images/veg-thali.jpg',
      },
      {
        name: { mr: 'भेंडी मसाला', en: 'Bhendi Masala' },
        description: {
          mr: 'कांदा-लसणाच्या फोडणीत परतलेला कुरकुरीत भेंडी मसाला.',
          en: 'Fresh okra tossed with onions, garlic and traditional spices.',
        },
        image: '/images/veg-thali.jpg',
      },
      {
        name: { mr: 'दाल तडका', en: 'Dal Tadka' },
        description: {
          mr: 'जिरे, लसूण आणि लाल मिरचीचा खमंग तडका दिलेली डाळ.',
          en: 'Slow-cooked lentils finished with a sizzling garlic-cumin tempering.',
        },
        image: '/images/veg-thali.jpg',
      },
      {
        name: { mr: 'कांदा भजी / भजी', en: 'Kanda Bhaji / Bhaji' },
        description: {
          mr: 'गरमागरम कुरकुरीत कांदा भजी — चहासोबत किंवा जेवणासोबत उत्तम.',
          en: 'Crispy golden onion fritters served hot.',
        },
        image: '/images/misal-pav.jpg',
      },
      {
        name: { mr: 'पोहे / उपमा', en: 'Pohe / Upma' },
        description: {
          mr: 'सकाळच्या नाश्त्यासाठी ताजे कांदे पोहे आणि गरम उपमा.',
          en: 'Fresh morning breakfast of Maharashtrian kanda pohe and warm upma.',
        },
        image: '/images/misal-pav.jpg',
      },
    ],
  },
  {
    id: 'chicken',
    label: { mr: 'नॉनव्हेज व चिकन स्पेशल', en: 'Non-Veg & Chicken' },
    items: [
      {
        name: { mr: 'अंडा करी', en: 'Anda Curry' },
        description: {
          mr: 'गावरान मसाल्यातील झणझणीत घरगुती अंडा करी.',
          en: 'Boiled eggs simmered in spicy homestyle Maharashtrian gravy.',
        },
        image: '/images/chicken-thali.jpg',
      },
      {
        name: { mr: 'चिकन करी', en: 'Chicken Curry' },
        description: {
          mr: 'भाकरी आणि भातासोबत अप्रतिम लागणारा गरमागरम चिकन रस्सा.',
          en: 'Flavorful homestyle chicken curry crafted for bhakri and rice.',
        },
        image: '/images/chicken-thali.jpg',
      },
      {
        name: { mr: 'चिकन मसाला', en: 'Chicken Masala' },
        description: {
          mr: 'कांदा-खोबऱ्याच्या दाट वाटणात शिजवलेला चिकन मसाला.',
          en: 'Tender chicken cooked in thick roasted onion-coconut masala.',
        },
        image: '/images/chicken-thali.jpg',
      },
      {
        name: { mr: 'चिकन 65', en: 'Chicken 65' },
        description: {
          mr: 'कढीपत्ता व लसणाच्या चवीचे कुरकुरीत आणि मसालेदार चिकन 65.',
          en: 'Crispy spiced chicken bites tossed with curry leaves and garlic.',
        },
        image: '/images/chicken-thali.jpg',
      },
      {
        name: { mr: 'चिकन हांडी', en: 'Chicken Handi' },
        description: {
          mr: 'कुटुंबासाठी आणि ग्रुपसाठी मातीच्या हांडीच्या चवीचं स्पेशल चिकन.',
          en: 'Rich, slow-cooked Chicken Handi ideal for families and groups.',
        },
        image: '/images/chicken-thali.jpg',
        tag: { mr: 'स्पेशल', en: 'Special' },
      },
      {
        name: { mr: 'चिकन तंदुरी', en: 'Chicken Tandoori' },
        description: {
          mr: 'दह्या-मसाल्यात मुरवून भाजलेली खमंग चिकन तंदुरी.',
          en: 'Char-grilled spiced tandoori chicken served with mint chutney.',
        },
        image: '/images/chicken-thali.jpg',
      },
      {
        name: { mr: 'चिकन लॉलीपॉप', en: 'Chicken Lollipop' },
        description: {
          mr: 'गरमागरम आणि कुरकुरीत चिकन लॉलीपॉप.',
          en: 'Crispy fried chicken lollipops with house dipping sauce.',
        },
        image: '/images/chicken-thali.jpg',
      },
      {
        name: { mr: 'चिकन दहिवडी', en: 'Chicken Dahiwadi' },
        description: {
          mr: 'खास दही व गावरान मसाल्यांची वेगळी चव असलेले चिकन दहिवडी.',
          en: 'Signature yogurt-and-spice Dahiwadi-style chicken preparation.',
        },
        image: '/images/chicken-thali.jpg',
      },
    ],
  },
  {
    id: 'mutton',
    label: { mr: 'मटण स्पेशल', en: 'Mutton Special' },
    items: [
      {
        name: { mr: 'मटण रस्सा', en: 'Mutton Rassa' },
        description: {
          mr: 'अस्सल झणझणीत तांबड्या रस्स्यात शिजवलेलं गावरान मटण.',
          en: 'Authentic spicy red rassa mutton cooked the traditional way.',
        },
        image: '/images/mutton-thali.jpg',
        tag: { mr: 'लोकप्रिय', en: 'Popular' },
      },
      {
        name: { mr: 'मटण हांडी', en: 'Mutton Handi' },
        description: {
          mr: 'मंद आचेवर शिजवलेली गावरान मटण हांडी.',
          en: 'Slow-simmered Mutton Handi rich with whole spices.',
        },
        image: '/images/mutton-thali.jpg',
        tag: { mr: 'स्पेशल', en: 'Special' },
      },
      {
        name: { mr: 'मटण सुक्का', en: 'Mutton Sukka' },
        description: {
          mr: 'खोबरं, कोथिंबीर आणि काळ्या मसाल्यातील खमंग मटण सुक्का.',
          en: 'Dry-roasted mutton tossed with coconut, coriander and black masala.',
        },
        image: '/images/mutton-thali.jpg',
      },
      {
        name: { mr: 'मटण मसाला', en: 'Mutton Masala' },
        description: {
          mr: 'भाकरी व रोटीसोबत खाण्यासाठी दाट ग्रेव्हीचा मटण मसाला.',
          en: 'Hearty mutton masala in thick homestyle gravy.',
        },
        image: '/images/mutton-thali.jpg',
      },
      {
        name: { mr: 'मटण पाय (पाया)', en: 'Mutton Paya' },
        description: {
          mr: 'पौष्टिक आणि मंद आचेवर उकळलेला पारंपरिक मटण पाया सूप/रस्सा.',
          en: 'Traditional slow-simmered Mutton Paya rich in spices.',
        },
        image: '/images/mutton-thali.jpg',
      },
      {
        name: { mr: 'मटण खिमा / बिर्याणी', en: 'Mutton Kheema / Biryani' },
        description: {
          mr: 'मसालेदार मटण खिमा आणि सुगंधी मटण दम बिर्याणी.',
          en: 'Spiced minced mutton kheema and aromatic mutton biryani.',
        },
        image: '/images/biryani.jpg',
      },
    ],
  },
  {
    id: 'fish',
    label: { mr: 'मासे स्पेशल', en: 'Fish Special' },
    items: [
      {
        name: { mr: 'मासे फ्राय', en: 'Fish Fry' },
        description: {
          mr: 'रवा आणि घरगुती मसाला लावून तळलेला कुरकुरीत मासा.',
          en: 'Crispy rava-coated fish shallow-fried with garlic and chili.',
        },
        image: '/images/fish-fry.jpg',
      },
      {
        name: { mr: 'मासे करी', en: 'Fish Curry' },
        description: {
          mr: 'कोकम आणि नारळाच्या वाटणातील आंबट-तिखट मासे करी.',
          en: 'Tangy coconut and kokum fish curry served steaming hot.',
        },
        image: '/images/fish-thali.jpg',
      },
      {
        name: { mr: 'सुरमई / पापलेट', en: 'Surmai / Pomfret' },
        description: {
          mr: 'ताज्या सुरमई किंवा पापलेटचे खास फ्राय व करी.',
          en: 'Fresh Surmai (Kingfish) or Pomfret prepared fry or curry.',
        },
        image: '/images/fish-fry.jpg',
        tag: { mr: 'स्पेशल', en: 'Special' },
      },
      {
        name: { mr: 'बांगडा तळलेला', en: 'Fried Bangda' },
        description: {
          mr: 'घरगुती मसाला भरून कुरकुरीत तळलेला ताजा बांगडा.',
          en: 'Whole mackerel marinated in spices and fried crisp.',
        },
        image: '/images/fish-fry.jpg',
      },
    ],
  },
  {
    id: 'breads',
    label: { mr: 'भाकरी, चपाती आणि रोटी', en: 'Bhakri, Chapati & Roti' },
    items: [
      {
        name: { mr: 'ज्वारी भाकरी', en: 'Jowar Bhakri' },
        description: {
          mr: 'हाताने थापलेली गरमागरम, मऊ आणि पौष्टिक ज्वारीची भाकरी.',
          en: 'Hand-patted, freshly roasted jowar millet flatbread.',
        },
        image: '/images/about-kitchen.jpg',
      },
      {
        name: { mr: 'बाजरी भाकरी', en: 'Bajra Bhakri' },
        description: {
          mr: 'गावरान रस्सा आणि ठेच्यासोबत खमंग बाजरीची भाकरी.',
          en: 'Traditional pearl millet bhakri, best paired with spicy rassa.',
        },
        image: '/images/about-kitchen.jpg',
      },
      {
        name: { mr: 'तांदूळ भाकरी', en: 'Rice Bhakri' },
        description: {
          mr: 'मासे करी आणि चिकनसोबत अप्रतिम लागणारी मऊ तांदळाची भाकरी.',
          en: 'Soft steamed-flour rice bhakri, ideal with fish and chicken curry.',
        },
        image: '/images/about-kitchen.jpg',
      },
      {
        name: { mr: 'चपाती / रोटी', en: 'Chapati / Roti' },
        description: {
          mr: 'घरगुती गव्हाच्या पिठाची मऊ घडीची चपाती.',
          en: 'Soft homestyle whole-wheat chapati.',
        },
        image: '/images/about-kitchen.jpg',
      },
      {
        name: { mr: 'तंदुरी रोटी', en: 'Tandoori Roti' },
        description: {
          mr: 'चिकन हांडी आणि पनीर भाजीसोबत गरमागरम तंदुरी रोटी.',
          en: 'Crisp-edged clay-oven tandoori roti.',
        },
        image: '/images/about-kitchen.jpg',
      },
    ],
  },
];

// ------------------------- Facilities -------------------------

export type Facility = {
  icon: 'users' | 'car' | 'shield' | 'leaf' | 'usersRound' | 'shoppingBag';
  title: Bi;
  text: Bi;
};

export const facilities: Facility[] = [
  {
    icon: 'users',
    title: { mr: 'फॅमिली सिटिंग', en: 'Family Seating' },
    text: { mr: 'कुटुंबासोबत बसण्यासाठी निवांत आणि आरामदायक व्यवस्था.', en: 'Comfortable seating for families.' },
  },
  {
    icon: 'car',
    title: { mr: 'पार्किंग सुविधा', en: 'Parking Available' },
    text: { mr: 'दुचाकी आणि चारचाकी वाहनांसाठी मोकळी व सुरक्षित जागा.', en: 'Easy parking space for bikes and cars.' },
  },
  {
    icon: 'shield',
    title: { mr: 'स्वच्छ वातावरण', en: 'Hygienic Kitchen' },
    text: { mr: 'स्वच्छ स्वयंपाकघर आणि ताज्या साहित्याचा दररोज वापर.', en: 'Clean kitchen and fresh daily ingredients.' },
  },
  {
    icon: 'leaf',
    title: { mr: 'निसर्गरम्य परिसर', en: 'Nature Ambience' },
    text: { mr: 'हिरव्यागार झाडांच्या सान्निध्यात शांत व प्रसन्न वातावरण.', en: 'Peaceful dining surrounded by greenery.' },
  },
  {
    icon: 'usersRound',
    title: { mr: 'गावरान कोंबडा स्पेशल', en: 'Gavran Kombda to Order' },
    text: { mr: 'खास ऑर्डरप्रमाणे गावरान कोंबडा घरगुती पद्धतीने तयार करून मिळेल.', en: 'Country chicken prepared fresh to order.' },
  },
  {
    icon: 'shoppingBag',
    title: { mr: 'पार्सल सुविधा (Takeaway)', en: 'Takeaway & Parcel' },
    text: { mr: 'घरच्यासाठी गरमागरम जेवण पार्सल नेण्याची सोय.', en: 'Freshly packed parcel & takeaway available.' },
  },
];

// ------------------------- Gallery -------------------------

export const galleryImages = [
  {
    src: '/images/banner-poster.png',
    alt: { mr: 'हॉटेल जिव्हाळा — घरगुती जेवणाची उत्तम चव...', en: 'Hotel Jivhala — Official Banner' },
    tall: false,
  },
  {
    src: '/images/hotel-exterior.jpg',
    alt: { mr: 'हॉटेल जिव्हाळा — काशीळ पाली रोड, शिरगाव फाटा', en: 'Hotel Jivhala — Kashil Pali Road, Shirgaon Phata' },
    tall: false,
  },
  {
    src: '/images/hero-courtyard.jpg',
    alt: { mr: 'निसर्गरम्य अंगण व बैठक व्यवस्था', en: 'Open-air nature courtyard' },
    tall: false,
  },
  {
    src: '/images/veg-thali.jpg',
    alt: { mr: 'जिव्हाळा स्पेशल शाकाहारी थाळी', en: 'Jivhala Special Veg Thali' },
    tall: false,
  },
  {
    src: '/images/mutton-thali.jpg',
    alt: { mr: 'गावरान मटण थाळी', en: 'Gavran Mutton Thali' },
    tall: false,
  },
  {
    src: '/images/garden-dining.jpg',
    alt: { mr: 'झाडांच्या सावलीतील जेवण', en: 'Shaded garden family dining' },
    tall: false,
  },
  {
    src: '/images/about-kitchen.jpg',
    alt: { mr: 'चुलीवरची ताजी ज्वारीची भाकरी', en: 'Jowar bhakri roasting on outdoor chulha' },
    tall: false,
  },
  {
    src: '/images/chul-cooking.jpg',
    alt: { mr: 'चुलीवर शिजवलेला गावरान रस्सा', en: 'Homestyle rassa simmering on wood-fired chulha' },
    tall: false,
  },
  {
    src: '/images/chicken-thali.jpg',
    alt: { mr: 'अस्सल चिकन थाळी', en: 'Authentic Chicken Thali' },
    tall: false,
  },
  {
    src: '/images/fish-fry.jpg',
    alt: { mr: 'कुरकुरीत मासे फ्राय (फिश फ्राय)', en: 'Crispy Fish Fry' },
    tall: false,
  },
  {
    src: '/images/biryani.jpg',
    alt: { mr: 'मातीच्या हंडीतील दम बिर्याणी', en: 'Clay-pot Dum Biryani' },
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
