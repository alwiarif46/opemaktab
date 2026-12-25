export const quietCornerPath = '/blog/quiet-corner-online-class/';

export const quietCorner = {
  en: {
    title: 'Set Up a Quiet Corner for Online Class | Open Maktab',
    heading: 'How to set up a quiet corner for online class',
    description: 'Test a spot for online class, adjust the chair and screen, and plan a backup that works in a shared home.',
    intro: 'Try the space at class time. A stable work surface, clear sound and a place for the books can make it easier for your child to follow the lesson.',
    blog: 'Back to the parent blog', library: 'Choose a practice page', safety: 'Read the child safety guidance'
  },
  ur: {
    title: 'آن لائن کلاس کے لیے پرسکون جگہ بنائیں | اوپن مکتب',
    heading: 'آن لائن کلاس کے لیے پرسکون جگہ کیسے بنائیں؟',
    description: 'کلاس کی جگہ آزمائیں، کرسی اور اسکرین درست کریں اور گھر میں ایک متبادل جگہ بھی منتخب کریں۔',
    intro: 'کلاس والے وقت پر جگہ آزمائیں۔ مضبوط میز، صاف آواز اور کتابوں کے لیے جگہ سے بچے کو سبق سمجھنے میں مدد مل سکتی ہے۔',
    blog: 'والدین کے بلاگ پر واپس جائیں', library: 'مشق کے لیے سبق منتخب کریں', safety: 'بچوں کی حفاظت کی رہنمائی پڑھیں'
  },
  hi: {
    title: 'ऑनलाइन कक्षा के लिए शांत जगह बनाएँ | ओपन मकतब',
    heading: 'ऑनलाइन कक्षा के लिए शांत जगह कैसे बनाएँ',
    description: 'ऑनलाइन कक्षा की जगह आज़माएँ, कुर्सी और स्क्रीन ठीक करें और साझा कमरे के लिए एक दूसरी जगह चुनें।',
    intro: 'कक्षा के समय जगह आज़माएँ। मज़बूत मेज़, साफ़ आवाज़ और किताबों के लिए जगह से बच्चे को पाठ समझने में मदद मिल सकती है।',
    blog: 'माता-पिता के ब्लॉग पर लौटें', library: 'अभ्यास के लिए पाठ चुनें', safety: 'बच्चों की सुरक्षा की जानकारी पढ़ें'
  }
};

export function quietCornerPage(language, pathFor, escape) {
  const copy = quietCorner[language];
  return [copy, `<section class="wrap maktab-intro">
    <header>
      <a class="text-link" href="${pathFor(language, '/blog/')}">${escape(copy.blog)}</a>
      <h1>${escape(copy.heading)}</h1>
      <p class="intro">${escape(copy.intro)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language, '/learn/')}">${escape(copy.library)}</a>
        <a class="text-link" href="${pathFor(language, '/child-safety/')}">${escape(copy.safety)}</a>
      </div>
    </header>
  </section>`];
}
