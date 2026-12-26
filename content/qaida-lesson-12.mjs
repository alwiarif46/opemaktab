const forms = ['لَمَ', 'لَمَّ', 'لَمِ', 'لَمِّ', 'لَبُ', 'لَبُّ'];
const examples = (labels) => forms.map((form, index) => [form, labels[index]]);

export const qaidaLesson12 = {
  en: {
    title: 'Noorani Qaida Lesson 12: Shaddah and Tashdīd',
    heading: 'Noorani Qaida Lesson 12: shaddah and tashdīd',
    description: 'Recognise shaddah and compare ordinary and doubled consonants. Use six short examples, a printable chart and explained answers.',
    intro: 'Find the shaddah on meem or baa. Then identify the short vowel that goes with the doubled consonant.',
    chart: 'Compare ordinary and doubled consonants',
    instruction: 'Read each pair with a teacher. Before reading, point to the shaddah and identify the short vowel.',
    examples: examples(['Meem with fatḥah', 'Doubled meem with fatḥah', 'Meem with kasrah', 'Doubled meem with kasrah', 'Baa with ḍammah', 'Doubled baa with ḍammah']),
    questions: [
      ['What does shaddah tell you about the consonant?', 'It tells you the consonant is doubled. The accompanying vowel follows the doubled consonant.'],
      ['Which short vowel follows the doubled meem in the second pair?', 'Kasrah follows the doubled meem. Look for the small slash associated with the shaddah.'],
      ['What stays the same in the two baa examples?', 'Both contain baa with ḍammah. Only the second example has a shaddah on baa.']
    ],
    audio: 'The pronunciation notes are pending teacher review. Reviewed audio is not available yet. Ask a qualified teacher to model each contrast.',
    reference: 'Arabic alphabet reference from Encyclopaedia Britannica'
  },
  ur: {
    title: 'نورانی قاعدہ سبق ۱۲: شدہ اور تشدید',
    heading: 'نورانی قاعدہ سبق ۱۲: شدہ اور تشدید',
    description: 'تشدید پہچانیں اور سادہ حرف کا تشدید والے حرف سے موازنہ کریں۔ چھ مختصر مثالیں، پرنٹ چارٹ اور مشقی سوال شامل ہیں۔',
    intro: 'میم یا با پر تشدید تلاش کریں۔ پھر دوہرے حرف کے ساتھ آنے والی چھوٹی حرکت دیکھیں۔',
    chart: 'سادہ اور تشدید والے حروف کا فرق',
    instruction: 'ہر جوڑا استاد کے ساتھ پڑھیں۔ پڑھنے سے پہلے تشدید دکھائیں اور چھوٹی حرکت پہچانیں۔',
    examples: examples(['میم پر زبر', 'میم پر تشدید اور زبر', 'میم پر زیر', 'میم پر تشدید اور زیر', 'با پر پیش', 'با پر تشدید اور پیش']),
    questions: [
      ['تشدید حرف کے بارے میں کیا بتاتی ہے؟', 'یہ بتاتی ہے کہ حرف کی آواز دوہری ہے۔ ساتھ کی حرکت دوہرے حرف کے بعد پڑھی جاتی ہے۔'],
      ['دوسرے جوڑے میں تشدید والی میم کے ساتھ کون سی حرکت ہے؟', 'تشدید والی میم کے ساتھ زیر ہے۔ تشدید کے پاس چھوٹی ترچھی لکیر دیکھیں۔'],
      ['با والی دونوں مثالوں میں کیا یکساں ہے؟', 'دونوں میں با پر پیش ہے۔ صرف دوسرے نمونے کی با پر تشدید ہے۔']
    ],
    audio: 'تلفظ کی تحریری وضاحت ابھی اساتذہ کے جائزے کے لیے ہے۔ جانچ شدہ آڈیو ابھی دستیاب نہیں۔ دونوں طرح کی مثالیں مستند استاد سے سنیں۔',
    reference: 'بریٹانیکا میں عربی حروفِ تہجی کا حوالہ'
  },
  hi: {
    title: 'नूरानी क़ायदा पाठ 12: शद्दा और तश्दीद',
    heading: 'नूरानी क़ायदा पाठ 12: शद्दा और तश्दीद',
    description: 'शद्दा पहचानें और साधारण और दोहरे अक्षरों की तुलना करें। छह छोटी मिसालें, प्रिंट चार्ट और समझाए गए जवाब देखें।',
    intro: 'मीम या बा के ऊपर शद्दा ढूँढ़ें। फिर दोहरे अक्षर के साथ वाली छोटी हरकत पहचानें।',
    chart: 'साधारण और दोहरे अक्षरों की तुलना',
    instruction: 'शिक्षक के साथ हर जोड़ी पढ़ें। पढ़ने से पहले शद्दा दिखाएँ और छोटी हरकत पहचानें।',
    examples: examples(['मीम पर ज़बर', 'मीम पर शद्दा और ज़बर', 'मीम पर ज़ेर', 'मीम पर शद्दा और ज़ेर', 'बा पर पेश', 'बा पर शद्दा और पेश']),
    questions: [
      ['शद्दा अक्षर के बारे में क्या बताता है?', 'यह बताता है कि अक्षर की आवाज़ दोहरी है। साथ वाली हरकत उस दोहरी आवाज़ के बाद आती है।'],
      ['दूसरी जोड़ी में शद्दा वाले मीम के साथ कौन सी हरकत है?', 'शद्दा वाले मीम के साथ ज़ेर है। शद्दा के पास छोटी तिरछी रेखा देखें।'],
      ['बा वाली दोनों मिसालों में क्या एक जैसा है?', 'दोनों में बा पर पेश है। केवल दूसरी मिसाल में बा पर शद्दा है।']
    ],
    audio: 'उच्चारण के लिखित संकेतों की शिक्षक समीक्षा बाकी है। समीक्षा किया गया ऑडियो अभी उपलब्ध नहीं है। हर जोड़ी किसी योग्य शिक्षक से सुनें।',
    reference: 'एनसाइक्लोपीडिया ब्रिटानिका में अरबी वर्णमाला'
  }
};
