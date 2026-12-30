import { defineIdea, t } from "../define";

export default defineIdea({
  slug: "momo-brand",
  category: "food",
  title: t("'Vaaf' momo counter", "'वाफ' मोमोज ब्रँड"),
  tagline: t(
    "Not another momo cart. An 80 sq ft glass counter, three products, and customers who come back every evening.",
    "मोमोजची अजून एक गाडी नाही. ८० स्क्वेअर फूटचा काचेचा काउंटर, तीनच प्रॉडक्ट आणि रोज संध्याकाळी परत येणारे कस्टमर.",
  ),
  facts: {
    space: t("80 sq ft", "८० स्क्वेअर फूट"),
    people: t("You and 1 helper", "तुम्ही आणि १ हेल्पर"),
    firstSale: t("3–4 weeks", "३–४ आठवडे"),
  },
  overview: [
    t(
      "Most momos are still sold from the same old carts. That leaves room for a small, clean brand that people remember by name.",
      "मोमोजच्या धंद्यात बरेच लोक अजूनही जुन्या गाड्यांवर अडकलेत. म्हणूनच नावाने लक्षात राहणाऱ्या, छोट्या आणि स्वच्छ ब्रँडला इथे जागा आहे.",
    ),
    t(
      "You don't need a big café. At an average of ₹80 a plate, 60 plates a day is ₹4,800 a day, or about ₹1.44 lakh in sales over 30 days. Rent, ingredients, packing and one helper's pay come out of that.",
      "मोठं कॅफे लागत नाही. सरासरी ८० रुपयांची प्लेट आणि दिवसाला ६० प्लेट, म्हणजे रोजचे ४,८०० रुपये आणि ३० दिवसांचा साधारण १ लाख ४४ हजारांचा सेल. भाडं, सामान, पॅकिंग आणि एका हेल्परचा पगार यातूनच द्यायचा.",
    ),
  ],
  plan: [
    {
      title: t("The name: वाफ", "नाव: वाफ"),
      body: t(
        "It means steam. Short and easy to remember. In the logo, hot steam rises from the letters as if from a steamer.",
        "छोटं आणि लगेच लक्षात राहणारं. लोगोमध्ये अक्षरावरची मात्रा म्हणजे स्टीमरमधून निघणारी गरम वाफ.",
      ),
    },
    {
      title: t("The place: near a crowd", "जागा: गर्दीजवळ"),
      body: t(
        "A clean glass counter near a college or IT park. Momos steam right in front of people, because food they can see being made sells better.",
        "कॉलेज किंवा आयटी पार्कजवळ स्वच्छ काचेचा काउंटर. मोमोज समोरच स्टीम होतात. जे समोर गरमागरम बनताना दिसतं, तेच जास्त विकलं जातं.",
      ),
    },
    {
      title: t("The twist: a line on every box", "ट्विस्ट: बॉक्सवरची ओळ"),
      body: t(
        "The box says 'No maida, just steam and taste'. The chutney cup says 'Guard this chutney'.",
        "बॉक्सवर छापलेलं असेल: 'मैदा नाही, फक्त वाफ आणि चव'. चटणीच्या डबीवर: 'ही चटणी जपून खा'.",
      ),
    },
    {
      title: t("The marketing: their stories", "मार्केटिंग: कस्टमरची स्टोरी"),
      body: t(
        "Students and office staff take the photo and post the story themselves. That advertising costs you nothing.",
        "कॉलेजची पोरं आणि ऑफिसवाले स्वतः फोटो काढून स्टोरी टाकतील. मार्केटिंग फ्रीमध्ये.",
      ),
    },
  ],
  kit: {
    menu: [
      {
        name: t("Steamed momos", "स्टीम मोमोज"),
        note: t("Thin wheat wrapper", "गव्हाचं पातळ कव्हर"),
        price: 70,
      },
      {
        name: t("Crispy momos", "कुरकुरीत मोमोज"),
        note: t("Fried to order", "ऑर्डर आल्यावरच तळलेले"),
        price: 80,
      },
      {
        name: t("Paneer tandoori momos", "पनीर तंदुरी मोमोज"),
        note: t("Straight off the grill", "थेट ग्रिलवरून"),
        price: 100,
      },
      {
        name: t("Office combo box", "ऑफिस कॉम्बो बॉक्स"),
        note: t("4 plates and all three chutneys, for the evening", "४ प्लेट आणि तिन्ही चटण्या, संध्याकाळसाठी"),
        price: 310,
      },
    ],
    menuNote: t(
      "Suggested prices. Check what is charged near you, and keep the average near ₹80 a plate.",
      "हे सुचवलेले दर आहेत. तुमच्या भागातले दर बघा आणि सरासरी प्लेट ₹८० च्या आसपास ठेवा.",
    ),
    sides: [t("Hot red", "तिखट लाल"), t("Roasted peanut", "भाजलेल्या शेंगदाण्याची"), t("Mint", "पुदिन्याची")],
    counter: [
      t("Steamer behind glass, facing the customer", "काचेमागे स्टीमर, कस्टमरच्या समोर"),
      t("Orders, UPI and pickup", "ऑर्डर, UPI आणि पिकअप"),
      t("Fryer and grill, with an exhaust above", "फ्रायर आणि ग्रिल, वर एक्झॉस्ट"),
      t("Table for filling and folding", "मोमोज भरायचं टेबल"),
      t("Fridge", "फ्रीज"),
      t("Sink", "सिंक"),
    ],
    loyalty: 7,
    firstMonth: [
      { item: t("Shop deposit, two months' rent", "जागेचं डिपॉझिट, दोन महिन्यांचं भाडं"), amount: 36000 },
      { item: t("First month's rent", "पहिल्या महिन्याचं भाडं"), amount: 18000 },
      { item: t("One helper's pay", "एका हेल्परचा पगार"), amount: 12000 },
      { item: t("Electricity, water and cleaning", "लाईट, पाणी आणि साफसफाई"), amount: 5000 },
    ],
    firstMonthNote: t(
      "Ingredients for the first 10 days are inside the starting cost. After that, buy from daily sales. The deposit comes back when you leave the shop.",
      "पहिल्या १० दिवसांचं सामान सुरुवातीच्या खर्चातच धरलंय. त्यानंतरचं सामान रोजच्या विक्रीतून घ्या. डिपॉझिट जागा सोडताना परत मिळतं.",
    ),
  },
  costs: [
    { item: t("Glass counter, lights and signboard", "काचेचा काउंटर, लाईट आणि बोर्ड"), amount: 45000 },
    { item: t("Steamer, gas burner and vessels", "स्टीमर, गॅस शेगडी आणि भांडी"), amount: 24000 },
    { item: t("Fridge", "फ्रीज"), amount: 20000 },
    { item: t("Fryer, grill and exhaust", "फ्रायर, ग्रिल आणि एक्झॉस्ट"), amount: 16000 },
    {
      item: t("Ingredients for the first 10 days", "पहिल्या १० दिवसांचं सामान"),
      amount: 15000,
    },
    {
      item: t("Printed boxes, chutney cups and cards", "छापील बॉक्स, चटणीच्या डब्या आणि कार्ड"),
      amount: 13000,
    },
    { item: t("Logo and registration", "लोगो आणि नोंदणी"), amount: 7000 },
  ],
  earnings: {
    period: "month",
    unit: t("plates a month", "महिन्याच्या प्लेट"),
    units: 1800,
    maxUnits: 4500,
    price: 80,
    unitCost: 42,
    fixedCost: 35000,
    note: t(
      "1,800 plates means 60 a day for 30 days. The cost of each plate is ingredients, gas, packing and a share of the free plates. Fixed cost is rent, electricity and one helper.",
      "१,८०० प्लेट म्हणजे ३० दिवस रोज ६०. एकामागे खर्च म्हणजे सामान, गॅस, पॅकिंग आणि फ्री प्लेटचा वाटा. ठरलेला खर्च म्हणजे भाडं, लाईट बिल आणि एका हेल्परचा पगार.",
    ),
  },
  customers: [
    t("College students, between and after classes", "कॉलेजची पोरं, लेक्चरच्या मध्ये आणि नंतर"),
    t("IT park and office staff on their evening break", "संध्याकाळच्या ब्रेकमधले आयटी पार्क आणि ऑफिसवाले"),
    t("Office groups ordering a combo box", "कॉम्बो बॉक्स मागवणारे ऑफिस ग्रुप"),
  ],
  steps: [
    {
      title: t("Count the evening crowd", "संध्याकाळची गर्दी मोजा"),
      body: t(
        "Stand outside two or three places from 5 to 8 pm. Pick the one where people already stop to eat.",
        "दोन-तीन जागांबाहेर संध्याकाळी ५ ते ८ उभे राहा. जिथे लोक आधीच खायला थांबतात, ती जागा निवडा.",
      ),
    },
    {
      title: t("Perfect the wheat wrapper", "गव्हाचं कव्हर जमवा"),
      body: t(
        "Wheat tears and dries faster than maida. Test it on 20 people until it stays thin and soft.",
        "गव्हाचं कव्हर मैद्यापेक्षा लवकर फाटतं आणि सुकतं. पातळ आणि मऊ राहीपर्यंत २० लोकांना खाऊ घालून बघा.",
      ),
    },
    {
      title: t("Set up the 80 sq ft", "८० स्क्वेअर फूट मांडा"),
      body: t(
        "Put the steamer at the front, behind glass. Fix the exhaust and water before you pay for the signboard.",
        "स्टीमर पुढे, काचेमागे ठेवा. बोर्डचे पैसे देण्याआधी एक्झॉस्ट आणि पाण्याची सोय करा.",
      ),
    },
    {
      title: t("Open with three products only", "फक्त तीन प्रॉडक्टने उघडा"),
      body: t(
        "Say no to the fourth item for three months. A short menu means less waste and faster plates.",
        "तीन महिने चौथा आयटम नको. छोटा मेनू म्हणजे कमी नासाडी आणि पटकन प्लेट.",
      ),
    },
    {
      title: t("Hand a card with the first plate", "पहिल्या प्लेटसोबत कार्ड द्या"),
      body: t(
        "Stamp it at once. Someone with one stamp has a reason to come back tomorrow.",
        "लगेच पहिला शिक्का मारा. एक शिक्का असलेल्या माणसाला उद्या परत यायचं कारण मिळतं.",
      ),
    },
    {
      title: t("Take the combo box to offices", "कॉम्बो बॉक्स ऑफिसमध्ये न्या"),
      body: t(
        "Visit five offices nearby and take evening orders on WhatsApp by 4 pm.",
        "जवळच्या पाच ऑफिसमध्ये जा. संध्याकाळच्या ऑर्डर दुपारी ४ पर्यंत व्हॉट्सॲपवर घ्या.",
      ),
    },
  ],
  licences: [
    t("FSSAI food registration", "FSSAI अन्न नोंदणी"),
    t("Shop registration and the local body's food licence", "दुकान नोंदणी आणि स्थानिक संस्थेचा खाद्य परवाना"),
    t("Trademark search before you print the brand name", "ब्रँडचं नाव छापण्याआधी ट्रेडमार्क तपासणी"),
  ],
  risks: [
    t(
      "The box says no maida, so there can be none in any wrapper, the crispy ones included. One false claim ends the brand.",
      "बॉक्सवर 'मैदा नाही' लिहिलंय, मग कुरकुरीत मोमोजसकट एकाही कव्हरमध्ये मैदा नको. एक खोटा दावा ब्रँड संपवतो.",
    ),
    t(
      "College holidays cut sales. Being near offices as well keeps the evenings busy.",
      "कॉलेजच्या सुट्ट्यांमध्ये विक्री कमी होते. जवळ ऑफिसही असतील तर संध्याकाळ चालू राहते.",
    ),
    t(
      "High rent eats the profit. At 60 plates a day, think twice above ₹18,000 a month.",
      "जास्त भाडं नफा खातं. दिवसाला ६० प्लेट असतील तर महिन्याला ₹१८,००० च्या वर जाण्याआधी दोनदा विचार करा.",
    ),
  ],
  schemes: ["mudra", "pmegp", "cmegp"],
});
