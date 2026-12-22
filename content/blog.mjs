const copies = {
  en: {
    title: 'Open Maktab Blog for Muslim Parents | Open Maktab',
    description: 'Practical guidance for Muslim parents on setting up online classes, helping siblings study, and making time for Islamic learning at home.',
    heading: 'The Open Maktab blog for parents',
    intro: 'Find ideas for making space for online lessons, sharing devices between siblings, and building a family practice routine that fits around school.',
    articles: 'Articles for parents', resources: 'Resources for your next session',
    links: [['Learning Library', 'Find a lesson or a printable to use together.'], ['Islamic quizzes', 'Review a familiar topic and talk through the answers.'], ['Parent FAQ', 'Read about classes, joining and learning at home.'], ['Ramadan family plan', 'Choose activities, duas and good deeds for the month.']]
  },
  ur: {
    title: 'مسلمان والدین کے لیے اوپن مکتب بلاگ',
    description: 'مسلمان والدین کے لیے آن لائن کلاسوں کی تیاری، بہن بھائیوں کے ساتھ پڑھائی اور گھر میں اسلامی تعلیم کے لیے وقت نکالنے کی تجاویز۔',
    heading: 'والدین کے لیے اوپن مکتب بلاگ',
    intro: 'آن لائن کلاس کے لیے جگہ بنائیں، بہن بھائیوں کے درمیان آلہ باری باری استعمال کریں اور اسکول کے ساتھ گھر کی پڑھائی کا معمول بنائیں۔',
    articles: 'والدین کے لیے مضامین', resources: 'اگلی مشق کے لیے وسائل',
    links: [['تعلیمی لائبریری', 'مل کر پڑھنے کے لیے سبق یا پرنٹ سرگرمی تلاش کریں۔'], ['اسلامی کوئز', 'مانوس موضوع دہرائیں اور جوابات پر بات کریں۔'], ['والدین کے سوالات', 'کلاسوں، شمولیت اور گھر میں پڑھائی کے بارے میں جانیں۔'], ['خاندان کا رمضان منصوبہ', 'مہینے کے لیے سرگرمیاں، دعائیں اور نیک کام چنیں۔']]
  },
  hi: {
    title: 'मुस्लिम माता-पिता के लिए ओपन मकतब ब्लॉग',
    description: 'ऑनलाइन कक्षा की तैयारी, भाई-बहनों की पढ़ाई और घर पर इस्लामी तालीम के लिए समय निकालने के व्यावहारिक सुझाव।',
    heading: 'माता-पिता के लिए ओपन मकतब ब्लॉग',
    intro: 'घर पर ऑनलाइन कक्षा की जगह बनाएँ, भाई-बहनों के बीच उपकरण बाँटें और स्कूल के साथ पढ़ाई का ऐसा क्रम बनाएँ जिसे परिवार निभा सके।',
    articles: 'माता-पिता के लिए लेख', resources: 'अगले अभ्यास के लिए संसाधन',
    links: [['लर्निंग लाइब्रेरी', 'साथ करने के लिए पाठ या प्रिंट गतिविधि खोजें।'], ['इस्लामी क्विज़', 'पहचाना हुआ विषय दोहराएँ और जवाबों पर बात करें।'], ['माता-पिता के सवाल', 'कक्षाओं, जुड़ने और घर पर पढ़ाई के बारे में जानें।'], ['रमज़ान की पारिवारिक योजना', 'महीने के लिए गतिविधियाँ, दुआएँ और नेक काम चुनें।']]
  }
};

const paths = ['/learn/', '/quizzes/', '/faq/', '/learn/ramadan/'];

export function blogPage(language, pathFor, escape, posts = []) {
  const copy = copies[language];
  return [copy, `<section class="wrap maktab-intro">
    <header>
      <h1>${escape(copy.heading)}</h1>
      <p class="intro">${escape(copy.intro)}</p>
    </header>
    ${posts.length ? `<section class="class-tracks" aria-labelledby="blog-articles">
      <h2 id="blog-articles">${escape(copy.articles)}</h2>
      <div class="class-grid">${posts.map(([path, post]) => `<article class="class-card">
        <h3><a class="text-link" href="${pathFor(language, path)}">${escape(post.heading)}</a></h3>
        <p>${escape(post.description)}</p>
      </article>`).join('')}</div>
    </section>` : ''}
    <section class="class-tracks" aria-labelledby="blog-resources">
      <h2 id="blog-resources">${escape(copy.resources)}</h2>
      <div class="class-grid">${copy.links.map(([label, detail], index) => `<article class="class-card">
        <h3><a class="text-link" href="${pathFor(language, paths[index])}">${escape(label)}</a></h3>
        <p>${escape(detail)}</p>
      </article>`).join('')}</div>
    </section>
  </section>`];
}
