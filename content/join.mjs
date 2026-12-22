const fields = [
  ['age', Array.from({ length: 13 }, (_, index) => String(index + 4))],
  ['group', ['boy', 'girl']],
  ['language', ['english', 'urdu', 'hindi', 'german']],
  ['level', ['beginner', 'letters', 'words', 'ayah']]
];

export const registration = {
  en: {
    title: 'Join a Free Online Maktab Class | Open Maktab',
    description: 'Parents can request a place in a free Open Maktab class for children ages 4–16.',
    heading: 'Join a free class',
    intro: 'A parent or guardian should fill in this form for one child at a time. We use the details to arrange a short placement call and look for a suitable group.',
    notice: 'English and Urdu classes are scheduled to start on 15 January 2027, with places for up to 100 children. Hindi and German groups open when enough children are waiting.',
    select: 'Choose an option', placement: 'Try the free reading level check',
    labels: ['Child’s age', 'Class group', 'Teaching language', 'Reading level', 'Country', 'Time zone', 'Preferred local days and times', 'Parent or guardian’s name', 'Parent or guardian’s email'],
    options: [['Boy', 'Girl'], ['English', 'Urdu', 'Hindi', 'German'], ['New to Arabic letters', 'Recognises Arabic letters', 'Can read Arabic words', 'Can read a Quran ayah']],
    consent: 'I am the parent or guardian and agree that Open Maktab may use these details to contact me about placement and classes.',
    privacyLink: 'Read the privacy notice',
    privacy: 'Please leave out your child’s name, photographs, identification and any medical details.',
    waiting: 'What happens next?',
    submit: 'Request a place',
    sending: 'Sending your request…',
    success: 'We received your request. Your child’s place is pending until we confirm a suitable group by email.',
    invalid: 'Check the form and try again.',
    closed: 'Registration is not open yet. If you have a question, email info@openmaktab.com.',
    unavailable: 'Registration is currently unavailable. Your request was not saved. Please try again later.'
  },
  ur: {
    title: 'مفت آن لائن مکتب کی کلاس میں شامل ہوں | اوپن مکتب',
    description: 'والدین اپنے ۴ سے ۱۶ سال کے بچے کے لیے اوپن مکتب کی مفت کلاس میں جگہ کی درخواست دے سکتے ہیں۔',
    heading: 'مفت کلاس میں شامل ہوں',
    intro: 'والدین یا سرپرست ایک وقت میں ایک بچے کے لیے فارم بھریں۔ ہم ان معلومات سے ایک مختصر تعارفی کال کا انتظام کرتے ہیں اور مناسب گروپ تلاش کرتے ہیں۔',
    notice: 'انگریزی اور اردو کلاسیں ۱۵ جنوری ۲۰۲۷ سے شروع کرنے کا منصوبہ ہے۔ آغاز میں زیادہ سے زیادہ ۱۰۰ بچوں کے لیے جگہ ہے۔ ہندی اور جرمن گروپ کافی بچوں کے انتظار میں ہونے پر شروع ہوں گے۔',
    select: 'ایک جواب منتخب کریں', placement: 'پڑھنے کی سطح کا مفت جائزہ لیں',
    labels: ['بچے کی عمر', 'کلاس کا گروپ', 'تدریس کی زبان', 'پڑھنے کی سطح', 'ملک', 'وقت کا علاقہ', 'مقامی وقت کے مطابق پسندیدہ دن اور اوقات', 'والد یا سرپرست کا نام', 'والد یا سرپرست کا ای میل'],
    options: [['لڑکا', 'لڑکی'], ['انگریزی', 'اردو', 'ہندی', 'جرمن'], ['عربی حروف سے واقف نہیں', 'عربی حروف پہچانتا ہے', 'عربی الفاظ پڑھ سکتا ہے', 'قرآن کی آیت پڑھ سکتا ہے']],
    consent: 'میں بچے کا والد، والدہ یا سرپرست ہوں اور اوپن مکتب کو اجازت دیتا ہوں کہ کلاس اور مناسب گروپ کے لیے ان معلومات کے ذریعے مجھ سے رابطہ کرے۔',
    privacyLink: 'رازداری کا نوٹس پڑھیں',
    privacy: 'بچے کا نام، تصویر، شناختی دستاویز یا طبی معلومات درج نہ کریں۔',
    waiting: 'آگے کیا ہوگا؟',
    submit: 'جگہ کی درخواست دیں',
    sending: 'درخواست بھیجی جا رہی ہے…',
    success: 'ہمیں آپ کی درخواست مل گئی ہے۔ مناسب گروپ کی تصدیق ہونے تک بچے کی جگہ زیرِ انتظار ہے۔ ہم ای میل سے اطلاع دیں گے۔',
    invalid: 'فارم چیک کریں اور دوبارہ کوشش کریں۔',
    closed: 'اندراج ابھی شروع نہیں ہوا۔ سوال کے لیے info@openmaktab.com پر ای میل کریں۔',
    unavailable: 'ابھی اندراج دستیاب نہیں ہے۔ درخواست محفوظ نہیں ہوئی۔ بعد میں دوبارہ کوشش کریں۔'
  },
  hi: {
    title: 'मुफ़्त ऑनलाइन मकतब कक्षा में जुड़ें | ओपन मकतब',
    description: 'माता-पिता 4 से 16 साल के बच्चों के लिए ओपन मकतब की मुफ़्त कक्षा में जगह माँग सकते हैं।',
    heading: 'मुफ़्त कक्षा में जुड़ें',
    intro: 'माता-पिता या अभिभावक एक बार में एक बच्चे के लिए फ़ॉर्म भरें। इन जानकारियों से हम एक छोटी कॉल तय करते हैं और बच्चे के लिए सही समूह ढूँढते हैं।',
    notice: 'अंग्रेज़ी और उर्दू की कक्षाएँ 15 जनवरी 2027 से शुरू करने की योजना है। शुरुआत में अधिकतम 100 बच्चों के लिए जगह है। पर्याप्त बच्चे प्रतीक्षा में हों तो हिन्दी और जर्मन के समूह शुरू होंगे।',
    select: 'एक विकल्प चुनें', placement: 'पढ़ने के स्तर की मुफ़्त जाँच करें',
    labels: ['बच्चे की उम्र', 'कक्षा का समूह', 'पढ़ाई की भाषा', 'पढ़ने का स्तर', 'देश', 'समय क्षेत्र', 'स्थानीय समय के अनुसार सुविधाजनक दिन और समय', 'माता-पिता या अभिभावक का नाम', 'माता-पिता या अभिभावक का ईमेल'],
    options: [['लड़का', 'लड़की'], ['अंग्रेज़ी', 'उर्दू', 'हिन्दी', 'जर्मन'], ['अरबी अक्षर सीखना शुरू कर रहा है', 'अरबी अक्षर पहचानता है', 'अरबी शब्द पढ़ सकता है', 'क़ुरआन की आयत पढ़ सकता है']],
    consent: 'मैं बच्चे का माता-पिता या अभिभावक हूँ और ओपन मकतब को स्तर और कक्षा के बारे में इन जानकारियों से मुझसे संपर्क करने की सहमति देता हूँ।',
    privacyLink: 'गोपनीयता सूचना पढ़ें',
    privacy: 'कृपया बच्चे का नाम, तस्वीर, पहचान पत्र या स्वास्थ्य संबंधी जानकारी न दें।',
    waiting: 'आगे क्या होगा?',
    submit: 'जगह के लिए अनुरोध भेजें',
    sending: 'अनुरोध भेजा जा रहा है…',
    success: 'हमें आपका अनुरोध मिल गया है। उपयुक्त समूह की पुष्टि ईमेल से होने तक जगह तय नहीं हुई है।',
    invalid: 'फ़ॉर्म जाँचकर फिर कोशिश करें।',
    closed: 'पंजीकरण अभी शुरू नहीं हुआ है। सवाल के लिए info@openmaktab.com पर ईमेल करें।',
    unavailable: 'पंजीकरण अभी उपलब्ध नहीं है। अनुरोध जमा नहीं हुआ। कृपया बाद में फिर कोशिश करें।'
  },
  de: {
    title: 'Für einen kostenlosen Korankurs anmelden | Open Maktab',
    description: 'Eltern und Erziehungsberechtigte können für Kinder von 4 bis 16 Jahren einen Kursplatz anfragen.',
    heading: 'Einen Kursplatz anfragen',
    intro: 'Bitte füllen Sie das Formular als Elternteil oder erziehungsberechtigte Person für jeweils ein Kind aus. Wir verwenden die Angaben für die Einstufung und zur Suche nach einer passenden Gruppe.',
    notice: 'Englisch- und urdusprachige Gruppen sind ab 15. Januar 2027 geplant. Deutschsprachige Gruppen öffnen, wenn genügend passende Kinder warten.',
    select: 'Bitte auswählen', placement: 'Lesestufe prüfen (auf Englisch)',
    labels: ['Alter des Kindes', 'Kursgruppe', 'Gewünschte Unterrichtssprache', 'Lesestufe', 'Land', 'Zeitzone', 'Verfügbare Tage und Zeiten (Ortszeit)', 'Name des Elternteils oder der erziehungsberechtigten Person', 'E-Mail der erziehungsberechtigten Person'],
    options: [['Junge', 'Mädchen'], ['Englisch', 'Urdu', 'Hindi', 'Deutsch'], ['Beginnt mit arabischen Buchstaben', 'Erkennt arabische Buchstaben', 'Kann arabische Wörter lesen', 'Kann einen Koranvers lesen']],
    consent: 'Ich bin ein Elternteil oder eine erziehungsberechtigte Person und stimme zu, dass Open Maktab diese Angaben für Rückfragen zur Einstufung und zum Unterricht verwendet.',
    privacy: 'Bitte nennen Sie keinen Namen des Kindes und senden Sie keine Fotos, Ausweise oder Gesundheitsdaten.',
    privacyLink: 'Datenschutzhinweis lesen (auf Englisch)',
    waiting: 'So funktioniert die Warteliste (auf Englisch)',
    submit: 'Anfrage senden',
    sending: 'Ihre Anfrage wird gesendet …',
    success: 'Wir haben Ihre Anfrage erhalten. Ein Platz ist erst sicher, wenn wir eine passende Gruppe per E-Mail bestätigen.',
    invalid: 'Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.',
    closed: 'Die Anmeldung ist noch nicht geöffnet. Bei Fragen schreiben Sie an info@openmaktab.com.',
    unavailable: 'Die Anmeldung ist derzeit nicht verfügbar. Ihre Anfrage wurde nicht gespeichert.'
  }
};

export function registrationPage(language, copy, pathFor, escape, { headingLevel = 1, id } = {}) {
  const select = ([name, values], index) => `<label>${escape(copy.labels[index])}
    <select name="${name}" required>
      <option value="">${escape(copy.select)}</option>
      ${values.map((value, i) => `<option value="${value}">${escape(index === 0 ? value : copy.options[index - 1][i])}</option>`).join('')}
    </select>
  </label>`;
  return `<section class="form-page wrap"${id ? ` id="${escape(id)}"` : ''}>
    <h${headingLevel}>${escape(copy.heading)}</h${headingLevel}>
    <p>${escape(copy.intro)}</p>
    <p>${escape(copy.notice)}</p>
    <p><a href="${pathFor(language, '/placement-test/')}">${escape(copy.placement)}</a></p>
    <form method="post" action="/api/registration" data-registration
      data-sending="${escape(copy.sending)}" data-success="${escape(copy.success)}"
      data-invalid="${escape(copy.invalid)}" data-unavailable="${escape(copy.unavailable)}" data-closed="${escape(copy.closed)}">
      <input type="hidden" name="locale" value="${language}">
      <div class="form-grid">
        ${fields.map(select).join('')}
        <label>${escape(copy.labels[4])}<input name="country" maxlength="80" required></label>
        <label>${escape(copy.labels[5])}<input name="timeZone" maxlength="80" placeholder="Europe/London" required></label>
        <label class="full-field">${escape(copy.labels[6])}<input name="availability" maxlength="180" required aria-describedby="registration-privacy"></label>
        <label>${escape(copy.labels[7])}<input name="parentName" autocomplete="name" maxlength="100" required></label>
        <label>${escape(copy.labels[8])}<input type="email" name="parentEmail" autocomplete="email" maxlength="254" required></label>
      </div>
      <p id="registration-privacy" class="form-note">${escape(copy.privacy)} <a href="${pathFor(language, '/privacy/')}">${escape(copy.privacyLink)}</a></p>
      <label class="consent"><input type="checkbox" name="consent" value="yes" required><span>${escape(copy.consent)}</span></label>
      <button class="button" type="submit">${escape(copy.submit)}</button>
      <p role="status" aria-live="polite" class="form-status"></p>
      <a class="text-link" href="${pathFor(language, '/waiting-list/')}" data-waiting hidden>${escape(copy.waiting)}</a>
    </form>
    <script type="module" src="/assets/registration.mjs"></script>
  </section>`;
}
