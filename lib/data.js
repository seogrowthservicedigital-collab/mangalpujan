/**
 * Centralized Content & Site Configuration
 * ----------------------------------------
 * Sabhi phone numbers, addresses, anushthan details, gallery photos,
 * videos aur Ujjain darshan ka content yahin se edit kiya ja sakta hai.
 */

export const IMG_BASE = 'https://mangalpujan.com/img/';

export const SITE_INFO = {
  siteUrl: 'https://mangalpujan.com',
  ogImage: `${IMG_BASE}bann01.jpg`,
  brandHindi: 'पंडित लोकेश शुक्ल',
  brandEnglish: 'Pandit Lokesh Shukl',
  tagline: 'Mangal Bhat Pujan, Ujjain',
  phoneDisplay: '7067355964',
  phoneFooter: '91-7067355964',
  phoneHref: 'tel:+91-7067355964',
  floatingCallHref: 'tel:+917067355964',
  whatsappNumber: '917067355964',
  whatsappHref: 'https://api.whatsapp.com/send?phone=917067355964',
  email: 'mangalpujan01@gmail.com',
  workingAddress: 'Working Address: 01, Akhand Mahakal Colony, Jaisinghpura, Ujjain (M.P.)',
  homeAddressLine1: 'Home Address: 7/2, Laxmipura,',
  homeAddressLine2: 'Bijana, Moman Badodiya, Shajapur, (M.P.)',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Akhand+Mahakal+Colony+Jaisinghpura+Ujjain&output=embed',
  qrImage: `${IMG_BASE}qr.png`,
  callIcon: 'https://mangalpujan.com/call.png',
  whatsappIcon: 'https://mangalpujan.com/whatsapp.png',
  copyright: '© 2026 Pandit Lokesh Shukl. All rights reserved.',
};

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Anushthan', href: '/anushthan' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Booking', href: '/booking' },
];

export const HERO_SLIDES = [
  {
    id: 1,
    image: `${IMG_BASE}bann01.jpg`,
    alt: 'पंडित लोकेश शुक्ल - हर शुभ कार्य का शुभ आरंभ',
    headline: 'हर शुभ कार्य का शुभ आरंभ।',
  },
  {
    id: 2,
    image: `${IMG_BASE}bann03.jpg`,
    alt: 'पंडित लोकेश शुक्ल - विश्वास के साथ हर शुभ कार्य',
    headline: 'विश्वास के साथ, हर शुभ कार्य।',
  },
  {
    id: 3,
    image: `${IMG_BASE}p1.jpg`,
    alt: 'श्री महाकालेश्वर ज्योतिर्लिंग उज्जैन',
    headline: '!! जय श्री महाकाल !!',
  },
  {
    id: 4,
    image: `${IMG_BASE}mangal.jpg`,
    alt: 'मंगल भात पूजन सेवा उज्जैन',
    headline: 'मंगल भात पूजन सेवा में आपका स्वागत है।',
  },
  {
    id: 5,
    image: `${IMG_BASE}g2.jpeg`,
    alt: 'ऑनलाइन पूजन बुकिंग उज्जैन',
    headline: 'ऑनलाइन पूजन बुकिंग उपलब्ध है',
  },
];

export const PUJA_TICKER_ITEMS = [
  'कालसर्प दोष',
  'मंगल भात पूजा',
  'गुरु चांडाल दोष',
  'महामृत्युंजय जाप',
  'रुद्राभिषेक',
  'कुंभ विवाह',
  'अर्क विवाह',
  'पितृ शांति',
  'नक्षत्र शांति',
  'नवग्रह शांति',
  'बगलामुखी हवन',
  'दुर्गा सप्तशती पाठ',
  'वास्तु पूजा',
  'यज्ञ',
  'भागवत कथा',
];

export const ABOUT_CONTENT = {
  panditImage: `${IMG_BASE}pandit-img.png`,
  panditImageAlt: 'पंडित लोकेश शुक्ल, उज्जैन',
  heading: 'पंडित लोकेश शुक्ल',
  aboutParagraph:
    'विशेष: हमारे द्वारा नि:शुल्क जन्म कुंडली देखी जाती है एवं सभी समस्या का निवारण किया जाता है। कालसर्प दोष, मंगल भात पूजा, गुरु चांडाल दोष, सूर्य/चंद्र ग्रहण दोष, महामृत्युंजय जाप, रुद्राभिषेक, कुंभ विवाह, अर्क विवाह, पितृ शांति, नक्षत्र शांति, नवग्रह शांति, बगलामुखी हवन, दुर्गा सप्तशती पाठ, वास्तु पूजा, यज्ञ, भागवत कथा एवं सभी धार्मिक अनुष्ठान विधि-विधान से संपन्न किए जाते हैं।',
  experienceLine:
    'धार्मिक अनुष्ठानों में रुचि बाल्यकाल से, विधि-विधान का ज्ञान विद्वान गुरुजनों से, 10 वर्षों का अनुभव, ज्योतिष शास्त्र का पूर्ण ज्ञान',
  bannerText: 'विश्वास और अनुभव का संगम | ऑनलाइन पूजन बुकिंग उपलब्ध है',
  counters: [
    { id: 'yajman', value: 100, suffix: '%', label: 'Happy Yajman' },
    { id: 'pujan', value: 11354, suffix: '+', label: 'Pujan Done' },
    { id: 'experience', value: 10, suffix: '', label: 'Years Experience' },
  ],
  features: [
    'शास्त्रानुसार वैदिक पूजा',
    'अनुभवी एवं विद्वान पंडित',
    'संपूर्ण पूजा सामग्री की व्यवस्था',
    'सरल, विश्वसनीय एवं पारदर्शी',
  ],
};

export const MANGAL_BHAT_DATA = {
  welcomeHeading: 'मंगल भात पूजन सेवा में आपका स्वागत है।',
  whatIsTitle: 'मंगल भात पूजन क्या है?',
  whatIsText:
    'यह मंगल दोष/मांगलिक दोष की शांति के लिए किया जाने वाला अनुष्ठान है, जिसमें भगवान शिव, माता पार्वती एवं मंगल देव की विधि-विधान से पूजा होती है। मान्यता है कि यह वैवाहिक जीवन की बाधाओं और मंगल ग्रह संबंधी समस्याओं की शांति के लिए किया जाता है।',
  noteText:
    'महत्वपूर्ण: मंगल दोष ज्योतिषीय मान्यताओं पर आधारित है, वैज्ञानिक प्रमाण उपलब्ध नहीं है।',
  beliefsTitle: 'मंगल दोष से जुड़ी मान्यताएँ',
  beliefs: [
    'विवाह में देरी या बाधाएँ',
    'वैवाहिक जीवन में तनाव',
    'रिश्तों में मतभेद',
    'क्रोध और मानसिक बेचैनी',
  ],
  remediesTitle: 'मंगल भात पूजन के उपाय',
  remedies: [
    'मंगल भात पूजन',
    'भगवान शिव की पूजा',
    'मंगल मंत्र जाप',
    'दान-पुण्य',
  ],
  remedyClosing: 'विधि-विधान से मंगल भात पूजन के लिए आज ही संपर्क करें।',
  collageImages: [
    { src: `${IMG_BASE}about1.jpeg`, alt: 'मंगल भात पूजन उज्जैन दर्शन' },
    { src: `${IMG_BASE}ab2.png`, alt: 'मंगल देव भात पूजन विधि' },
    { src: `${IMG_BASE}ab1.jpg`, alt: 'शिव पार्वती एवं मंगल देव पूजन' },
    { src: `${IMG_BASE}about001.jpeg`, alt: 'श्री मंगलनाथ मंदिर उज्जैन भात पूजा' },
  ],
};

export const ANUSHTHAN_LIST = [
  {
    id: 'mangal-bhat-puja',
    nameHi: 'मंगल भात पूजा',
    nameEn: 'Mangal Bhat Puja',
    image: `${IMG_BASE}mangal.jpg`,
    alt: 'मंगल भात पूजा उज्जैन',
    shortDesc:
      'मंगल/कुज दोष शांति एवं वैवाहिक सुख के लिए श्री मंगलनाथ धाम उज्जैन में विशेष भात पूजन।',
    detail:
      'उज्जैन को मंगल ग्रह की जन्मभूमि मानी जाती है। यहाँ मंगल/कुज दोष की शांति हेतु भगवान शिव, माता पार्वती एवं मंगल देव का भात अर्पण करके शास्त्रोक्त विधि से विशेष पूजन व अभिषेक संपन्न कराया जाता है।',
    bullets: [
      'मांगलिक दोष एवं विवाह बाधा निवारण हेतु विशेष अनुष्ठान',
      'संपूर्ण पूजा सामग्री व शुद्ध वैदिक मंत्रोच्चार सहित विधि',
      'नि:शुल्क जन्म कुंडली जांच एवं शुभ मुहूर्त मार्गदर्शन',
    ],
  },
  {
    id: 'kalsarp-dosh',
    nameHi: 'कालसर्प दोष',
    nameEn: 'Kalsarp Dosh',
    image: `${IMG_BASE}kal.png`,
    alt: 'कालसर्प दोष निवारण उज्जैन',
    introTag: '!! जय श्री महाकाल !!',
    shortDesc:
      'राहु-केतु के बीच सात ग्रह आने से बने कालसर्प योग की शांति हेतु उज्जैन में वैदिक पूजन।',
    detail:
      'जब जन्म कुंडली में राहु-केतु के बीच सात ग्रह स्थित हो जाते हैं, तो कालसर्प दोष निर्मित होता है। उज्जैन में पवित्र मंत्रोच्चार, नाग-नागिन पूजन एवं विशेष हवन द्वारा इसकी पूर्ण शांति कराई जाती है।',
    bullets: [
      'सभी प्रकार के कालसर्प योगों की शास्त्रोक्त शांति',
      'राहु-केतु मंत्र जाप, नाग पूजन एवं तर्पण विधि',
      'कार्य, व्यापार व जीवन में स्थिरता हेतु संकल्प पूजा',
    ],
  },
  {
    id: 'mahamrityunjay-jaap',
    nameHi: 'महामृत्युंजय जाप',
    nameEn: 'Mahamrityunjay Jaap',
    image: `${IMG_BASE}s2.jpg`,
    alt: 'महामृत्युंजय जाप उज्जैन',
    mantra:
      'ऊँ हौं जूं सः ऊँ भूर्भुवः स्वः ऊँ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्‌। उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात्‌ ऊँ स्वः भुवः भूः ऊँ सः जूं हौं ऊँ।',
    shortDesc:
      'आरोग्य, दीर्घायु और संकट निवारण हेतु विद्वान ब्राह्मणों द्वारा सविधि महामृत्युंजय मंत्र जाप।',
    detail:
      'भगवान शिव का महामृत्युंजय मंत्र स्वास्थ्य लाभ, दीर्घायु और जीवन के बड़े संकटों से रक्षा के लिए अत्यंत फलदायी माना जाता है। शुद्ध उच्चारण के साथ नियत संख्या में जाप एवं दशांश हवन कराया जाता है।',
    bullets: [
      'सवा लाख / 51 हजार / 21 हजार मंत्र जाप की व्यवस्था',
      'रोग निवारण, दीर्घायु व परिवार कल्याण हेतु संकल्प',
      'दशांश हवन एवं भगवान शिव का रुद्राभिषेक समापन',
    ],
  },
  {
    id: 'rudrabhishek-puja',
    nameHi: 'रुद्राभिषेक पूजा',
    nameEn: 'Rudrabhishek Puja',
    image: `${IMG_BASE}rudra.jpg`,
    alt: 'रुद्राभिषेक पूजा उज्जैन',
    shortDesc:
      'भगवान शिव का पावन पूजन एवं पंचामृत अभिषेक, समस्त मनोकामना पूर्ति और शांति हेतु।',
    detail:
      'भगवान शिव का पूजन और रुद्राभिषेक मनोकामना पूर्ति, सुख-समृद्धि तथा मानसिक शांति का सर्वोत्तम वैदिक उपाय है। शुक्ल यजुर्वेदीय मंत्रों के साथ दूध, दही, घी, शहद व गंगाजल से अभिषेक किया जाता है।',
    bullets: [
      'शुक्ल यजुर्वेदीय रुद्राष्टाध्यायी पाठ के साथ अभिषेक',
      'मनोकामना पूर्ति, आरोग्य एवं गृह शांति हेतु श्रेष्ठ पूजा',
      'सावन, प्रदोष, शिवरात्रि व किसी भी शुभ तिथि पर बुकिंग',
    ],
  },
  {
    id: 'navgrah-jaap',
    nameHi: 'नवग्रह जाप',
    nameEn: 'Navgrah Jaap Anushthan',
    image: `${IMG_BASE}nav.jpg`,
    alt: 'नवग्रह जाप अनुष्ठान उज्जैन',
    shloka:
      'ॐ ब्रह्मामुरारि त्रिपुरान्तकारी भानु: शशि भूमिसुतो बुध च। गुरु च शुक्र: शनि राहु केतव: सर्वेग्रहा: शान्ति करा: भवन्तु।।',
    shortDesc:
      'जन्म कुंडली के नौ ग्रहों की शांति व अनुकूलता हेतु वैदिक नवग्रह मंडल पूजन एवं हवन।',
    detail:
      'कुंडली में अशुभ ग्रहों की दशा या महादशा के निवारण हेतु नवग्रह मंडल स्थापना करके प्रत्येक ग्रह के वैदिक मंत्रों का जाप और विशिष्ट समिधाओं से हवन विधिपूर्वक संपन्न कराया जाता है।',
    bullets: [
      'सूर्य से केतु तक सभी नौ ग्रहों का विधिवत मंत्र जाप',
      'ग्रह दशा-अंतर्दशा व जीवन बाधाओं की शांति हेतु उपयोगी',
      'नि:शुल्क कुंडली जांच के अनुसार उचित पूजन विधान',
    ],
  },
  {
    id: 'navchandi-satchandi',
    nameHi: 'नवचंडी / सतचंडी',
    nameEn: 'Navchandi/Satchandi',
    image: null,
    alt: 'नवचंडी एवं सतचंडी अनुष्ठान',
    shortDesc:
      'माँ भगवती की कृपा व परिवार सुरक्षा हेतु श्री दुर्गा सप्तशती पाठ एवं महायज्ञ हवन।',
    detail:
      'नवचंडी एवं सतचंडी अनुष्ठान में विद्वान आचार्यों द्वारा श्री दुर्गा सप्तशती का पाठ व हवन विधिपूर्वक किया जाता है। यह अनुष्ठान शक्ति, समृद्धि एवं समस्त संकटों से रक्षा हेतु श्रेष्ठ माना जाता है।',
    bullets: [
      'दुर्गा सप्तशती पाठ एवं विशेष आहुतियों के साथ हवन',
      'परिवार की सुख-शांति, उन्नति व रक्षा हेतु संकल्प',
      'कन्या पूजन, ब्राह्मण भोजन एवं पूर्णाहुति सहित व्यवस्था',
    ],
  },
  {
    id: 'baglamukhi-anushthan',
    nameHi: 'बगलामुखी अनुष्ठान',
    nameEn: 'Baglamukhi Anushthan',
    image: null,
    alt: 'बगलामुखी अनुष्ठान',
    shortDesc:
      'संकट निवारण, वाद-विवाद विजय एवं सकारात्मक ऊर्जा हेतु माँ बगलामुखी मंत्र जाप व हवन।',
    detail:
      'माँ बगलामुखी की कृपा प्राप्त करने हेतु पीत वस्त्र, हल्दी एवं वैदिक विधि से मंत्र जाप व हवन संपन्न कराया जाता है। यह अनुष्ठान शत्रु बाधा निवारण और कार्य सिद्धि के लिए प्रसिद्ध है।',
    bullets: [
      'विद्वान पंडितों द्वारा विधिवत बगलामुखी मंत्र जाप व हवन',
      'न्यायालयीन, व्यावसायिक व जीवन संकटों से सुरक्षा हेतु',
      'पूर्ण शुद्धता, गोपनीयता एवं शास्त्रोक्त नियमों का पालन',
    ],
  },
];

// Footer Column 3 exact display order & labels
export const FOOTER_ANUSHTHAN_LINKS = [
  { label: 'Kalsarp Dosh', href: '/anushthan#kalsarp-dosh' },
  { label: 'Mangal Bhat Puja', href: '/anushthan#mangal-bhat-puja' },
  { label: 'Mahamrityunjay Jaap', href: '/anushthan#mahamrityunjay-jaap' },
  { label: 'Rudrabhishek Puja', href: '/anushthan#rudrabhishek-puja' },
  { label: 'Navchandi/Satchandi', href: '/anushthan#navchandi-satchandi' },
  { label: 'Baglamukhi Anushthan', href: '/anushthan#baglamukhi-anushthan' },
  { label: 'Navgrah Jaap Anushthan', href: '/anushthan#navgrah-jaap' },
];

export const GALLERY_PHOTOS = [
  { id: 1, src: `${IMG_BASE}g2.jpeg`, alt: 'उज्जैन वैदिक पूजन झलक 1' },
  { id: 2, src: `${IMG_BASE}g02.jpg`, alt: 'मंगल भात पूजन अनुष्ठान 2' },
  { id: 3, src: `${IMG_BASE}g4.jpeg`, alt: 'पंडित लोकेश शुक्ल पूजन दृश्य 3' },
  { id: 4, src: `${IMG_BASE}g1.jpeg`, alt: 'कालसर्प एवं नवग्रह पूजा 4' },
  { id: 5, src: `${IMG_BASE}g6.jpeg`, alt: 'रुद्राभिषेक एवं वैदिक हवन 5' },
  { id: 6, src: `${IMG_BASE}g03.jpg`, alt: 'यजमान संकल्प पूजन 6' },
  { id: 7, src: `${IMG_BASE}g5.jpeg`, alt: 'मंगलनाथ मंदिर पूजन झलक 7' },
  { id: 8, src: `${IMG_BASE}g7.jpeg`, alt: 'वैदिक मंत्रोच्चार एवं आरती 8' },
  { id: 9, src: `${IMG_BASE}g8.jpeg`, alt: 'पवित्र अनुष्ठान समापन 9' },
];

export const PUJAN_VIDEOS = [
  { id: 1, src: `${IMG_BASE}v1.mp4`, title: 'वैदिक पूजन वीडियो 1' },
  { id: 2, src: `${IMG_BASE}v2.mp4`, title: 'वैदिक पूजन वीडियो 2' },
  { id: 3, src: `${IMG_BASE}v3.mp4`, title: 'वैदिक पूजन वीडियो 3' },
  { id: 4, src: `${IMG_BASE}v4.mp4`, title: 'वैदिक पूजन वीडियो 4' },
  { id: 5, src: `${IMG_BASE}v5.mp4`, title: 'वैदिक पूजन वीडियो 5' },
  { id: 6, src: `${IMG_BASE}v6.mp4`, title: 'वैदिक पूजन वीडियो 6' },
  { id: 7, src: `${IMG_BASE}v7.mp4`, title: 'वैदिक पूजन वीडियो 7' },
  { id: 8, src: `${IMG_BASE}v8.mp4`, title: 'वैदिक पूजन वीडियो 8' },
];

export const UJJAIN_DARSHAN = [
  {
    id: 'mahakaleshwar',
    name: 'Mahakaleshwar Jyotirlinga',
    image: `${IMG_BASE}p1.jpg`,
    alt: 'Mahakaleshwar Jyotirlinga Ujjain',
  },
  {
    id: 'harsiddhi',
    name: 'Harsiddhi Mata',
    image: `${IMG_BASE}p2.jpg`,
    alt: 'Harsiddhi Mata Mandir Ujjain',
  },
  {
    id: 'mangalnath',
    name: 'Mangalnath Mandir',
    image: `${IMG_BASE}p3.jpg`,
    alt: 'Mangalnath Mandir Ujjain',
  },
  {
    id: 'kaal-bhairav',
    name: 'Kaal Bhairav',
    image: `${IMG_BASE}p4.jpg`,
    alt: 'Kaal Bhairav Mandir Ujjain',
  },
  {
    id: 'gadkalika',
    name: 'Gadkalika Mata',
    image: `${IMG_BASE}p5.jpg`,
    alt: 'Gadkalika Mata Mandir Ujjain',
  },
  {
    id: 'chintaman',
    name: 'Chintaman Ganesh',
    image: `${IMG_BASE}p6.jpg`,
    alt: 'Chintaman Ganesh Mandir Ujjain',
  },
];

export const MANTRA_SLIDES = [
  {
    id: 'mahamrityunjay',
    title: 'महामृत्युंजय जाप',
    mantra:
      'ऊँ हौं जूं सः ऊँ भूर्भुवः स्वः ऊँ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्‌। उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात्‌ ऊँ स्वः भुवः भूः ऊँ सः जूं हौं ऊँ।',
    bgImage: `${IMG_BASE}s2.jpg`,
    href: '/anushthan#mahamrityunjay-jaap',
  },
  {
    id: 'navgrah',
    title: 'नवग्रह जाप',
    mantra:
      'ॐ ब्रह्मामुरारि त्रिपुरान्तकारी भानु: शशि भूमिसुतो बुध च। गुरु च शुक्र: शनि राहु केतव: सर्वेग्रहा: शान्ति करा: भवन्तु।।',
    bgImage: `${IMG_BASE}nav.jpg`,
    href: '/anushthan#navgrah-jaap',
  },
];

export const SLIDER_PHOTOS = [
  ...GALLERY_PHOTOS,
  { id: 10, src: `${IMG_BASE}about1.jpeg`, alt: 'मंगल भात पूजन उज्जैन दर्शन' },
  { id: 11, src: `${IMG_BASE}ab2.png`, alt: 'मंगल देव भात पूजन विधि' },
  { id: 12, src: `${IMG_BASE}ab1.jpg`, alt: 'शिव पार्वती एवं मंगल देव पूजन' },
  { id: 13, src: `${IMG_BASE}about001.jpeg`, alt: 'श्री मंगलनाथ मंदिर उज्जैन भात पूजा' },
];
