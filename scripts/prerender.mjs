import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const templatePath = path.join(distDir, 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');

const routes = [
  {
    slug: '',
    crumb: 'Home',
    title: 'Hotel Jivhala | Family Restaurant, Kashil Pali Road Karad',
    description:
      'Authentic chulha Mutton, Chicken, Gavran, Fish & Veg Thali with unlimited bhakri & rice at Hotel Jivhala, Shirgaon Fata, Kashil Pali Road, Karad.',
    h1: 'हॉटेल जिव्हाळा — स्वाद आपुलकीचा, जिव्हाळा मनाचा! | Hotel Jivhala Family Restaurant',
    body: `
      <p>काशीळ, पाली आणि शिरगाव फाटा (काशीळ पाली रोड, ता. कराड, जि. सातारा – ४१५१०९) जवळ चुलीवरच्या अस्सल घरगुती जेवणाचं उत्तम फॅमिली रेस्टॉरंट.</p>
      <h2>Popular Thalis (Unlimited Bhakri, Rice &amp; Rassa)</h2>
      <ul>
        <li>व्हेज थाळी (Veg Thali) – ₹150</li>
        <li>चिकन थाळी (Chicken Thali) – ₹180</li>
        <li>मटण थाळी (Mutton Thali) – ₹300</li>
        <li>गावरान थाळी (Gavran Thali) – ₹350</li>
        <li>फिश थाळी (Fish Thali) – ₹180</li>
      </ul>
    `,
  },
  {
    slug: 'menu',
    crumb: 'Menu & Prices',
    title: 'Menu & Prices | Hotel Jivhala – Veg, Chicken, Mutton, Gavran & Fish Thali',
    description:
      'Full menu and prices at Hotel Jivhala, Kashil Pali Road, Karad – Veg Thali ₹150, Chicken Thali ₹180, Mutton Thali ₹300, Gavran Thali ₹350, Biryani & Fry Plates.',
    h1: 'आमचा खास मेनू व दर | Hotel Jivhala Menu & Prices',
    body: `
      <p>प्रत्येक थाळीत अमर्यादित भाकरी, भात व रस्सा (भाकरी आणि चपाती दोन्ही मिळतील).</p>
      <ul>
        <li>व्हेज थाळी (Veg Thali) – ₹150</li>
        <li>चिकन थाळी (Chicken Thali) – ₹180</li>
        <li>मटण थाळी (Mutton Thali) – ₹300</li>
        <li>गावरान थाळी (Gavran Thali) – ₹350</li>
        <li>फिश थाळी (Fish Thali) – ₹180</li>
        <li>चिकन बिर्याणी (Chicken Biryani) – Full ₹400 / Half ₹200</li>
        <li>मटण बिर्याणी (Mutton Biryani) – Full ₹500 / Half ₹250</li>
        <li>मटण १ किलो बिर्याणी (Mutton 1 KG Biryani - 8 Persons) – ₹1600</li>
        <li>गावरान कोंबडा फक्त रस्सा (Gavran Kombda Rassa Only) – ₹1000</li>
        <li>मच्छी फ्राय (Macchi Fry 1 Piece) – ₹100 | चिकन फ्राय – ₹125 | मटण फ्राय – ₹250</li>
        <li>ज्वारी भाकरी – ₹30 | बाजरी भाकरी – ₹25 | चपाती – ₹20 | भात – ₹50</li>
      </ul>
    `,
  },
  {
    slug: 'about',
    crumb: 'About Us',
    title: 'About Us | Hotel Jivhala Family Restaurant, Kashil Pali Road Karad',
    description:
      'The story of Hotel Jivhala – authentic wood-fired chulha cooking, hand-pounded gavran spices, and heartfelt family hospitality near Kashil & Pali.',
    h1: 'आमच्याबद्दल | About Hotel Jivhala',
    body: `
      <p>हॉटेल जिव्हाळा म्हणजे निसर्गाच्या सान्निध्यात चुलीवरची भाकरी, गावरान रस्सा आणि घरच्या पंगतीची ऊब अनुभवण्याचं ठिकाण.</p>
      <p>प्रोप्रा. श्री. विजय यादव (बापू) · पत्ता: शिरगाव फाटा, काशीळ पाली रोड, ता. कराड, जि. सातारा – ४१५१०९.</p>
    `,
  },
  {
    slug: 'facilities',
    crumb: 'Facilities',
    title: 'Facilities | Hotel Jivhala – Parking, Family Hall, Bonfire & Chulha',
    description:
      'Spacious parking, indoor & open-air family seating, clean washrooms, handwash station, and evening bonfire at Hotel Jivhala, Shirgaon Fata, Karad.',
    h1: 'आमच्या सुविधा | Facilities at Hotel Jivhala',
    body: `
      <ul>
        <li>मोकळी बाहेरील व आतील फॅमिली बैठक व्यवस्था (Outdoor &amp; Indoor Family Seating)</li>
        <li>प्रशस्त पार्किंग सुविधा (Spacious Car &amp; Bike Parking)</li>
        <li>चुलीवरचं अस्सल जेवण (Wood-Fired Chulha Cooking)</li>
        <li>स्वच्छ प्रसाधनगृह व हात धुण्याची सोय (Clean Washroom &amp; Handwash)</li>
        <li>संध्याकाळी शेकोटीची सोय (Evening Bonfire Seating)</li>
        <li>थंड पेये व मिनरल वॉटर (Chilled Cold Drinks &amp; Water)</li>
      </ul>
    `,
  },
  {
    slug: 'gallery',
    crumb: 'Gallery',
    title: 'Gallery | Hotel Jivhala – Photos of Courtyard, Chulha & Facilities',
    description:
      'Real photos of Hotel Jivhala at Shirgaon Fata, Kashil Pali Road, Karad – exterior, wood-fired chulha bhakri, rassa, dining hall, parking, and bonfire.',
    h1: 'गॅलरी | Photos of Hotel Jivhala',
    body: `
      <p>हॉटेल जिव्हाळा — काशीळ पाली रोड, शिरगाव फाटा येथील परिसर, चुलीवरचं जेवण, बैठक व्यवस्था आणि पार्किंगचे खरे फोटो.</p>
    `,
  },
  {
    slug: 'contact',
    crumb: 'Contact & Directions',
    title: 'Contact & Directions | Hotel Jivhala – Shirgaon Fata, Kashil Pali Road, Karad',
    description:
      'Visit Hotel Jivhala at Shirgaon Fata, Kashil Pali Road, Taluka Karad, District Satara 415109. Call +91 9850104188 or +91 9145104188.',
    h1: 'संपर्क आणि पत्ता | Contact Hotel Jivhala',
    body: `
      <p>पत्ता: शिरगाव फाटा, काशीळ पाली रोड, तालुका कराड, जिल्हा सातारा, महाराष्ट्र – ४१५१०९.</p>
      <p>संपर्क: 9850104188 / 9145104188 · वेळ: सोम–शुक्र सकाळी ८ ते रात्री १०, शनि–रवि सकाळी ७ ते रात्री ११.</p>
    `,
  },
];

for (const route of routes) {
  const url = route.slug ? `https://hoteljivhala.in/${route.slug}` : 'https://hoteljivhala.in/';
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${route.description}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="mr-IN" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="mr-IN" href="${url}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="en-IN" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="en-IN" href="${url}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="x-default" href="${url}" />`
  );
  if (route.slug) {
    const breadcrumbLd = `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://hoteljivhala.in/' },
        { '@type': 'ListItem', position: 2, name: route.crumb, item: url },
      ],
    })}</script>`;
    html = html.replace('</head>', `  ${breadcrumbLd}\n  </head>`);
  }
  html = html.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${url}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${route.title}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${route.description}" />`
  );
  html = html.replace(
    /<meta name="twitter:url" content="[^"]*" \/>/,
    `<meta name="twitter:url" content="${url}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${route.title}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${route.description}" />`
  );

  const seoShell = `
    <div id="root">
      <main style="max-width:760px;margin:40px auto;padding:16px;font-family:sans-serif;color:#1B3426">
        <h1>${route.h1}</h1>
        ${route.body}
        <nav aria-label="Primary">
          <a href="/">Home</a> | <a href="/menu">Menu</a> | <a href="/about">About</a> | <a href="/facilities">Facilities</a> | <a href="/gallery">Gallery</a> | <a href="/contact">Contact</a>
        </nav>
      </main>
    </div>`;

  html = html.replace('<div id="root"></div>', seoShell);

  const outPath = route.slug
    ? path.join(distDir, route.slug, 'index.html')
    : templatePath;

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Pre-rendered: ${outPath}`);
}
