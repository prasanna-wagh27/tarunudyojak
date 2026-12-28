import { defineIdea, t } from "../define";

export default defineIdea({
  slug: "oyster-mushroom",
  category: "farm",
  title: t("Oyster mushroom farming", "धिंगरी मशरूम उत्पादन"),
  tagline: t(
    "One spare room, wheat straw and clean habits. Ready to pick in about a month.",
    "एक रिकामी खोली, गव्हाचा भुसा आणि स्वच्छतेची सवय. साधारण महिन्याभरात तोडणी.",
  ),
  facts: {
    space: t("200 sq ft room", "२०० चौ. फूट खोली"),
    people: t("1–2 people", "१–२ माणसं"),
    firstSale: t("5–6 weeks", "५–६ आठवडे"),
  },
  overview: [
    t(
      "Oyster mushroom, or dhingri, grows on straw in hanging bags. It needs no land, no sunlight and very little water, and it handles Maharashtra's weather better than button mushroom.",
      "धिंगरी म्हणजे ऑयस्टर मशरूम. टांगलेल्या पिशव्यांमध्ये भुशावर वाढतं. जमीन नको, ऊन नको, पाणीही कमी लागतं. बटण मशरूमपेक्षा महाराष्ट्राच्या हवामानात ते सोपं जातं.",
    ),
    t(
      "Growing is the easy half. Fresh mushrooms last only a day or two, so find your buyers first and learn to dry what doesn't sell.",
      "पिकवणं हा सोपा भाग आहे. ताजं मशरूम एक-दोन दिवसच टिकतं. त्यामुळे आधी ग्राहक शोधा आणि उरलेलं वाळवायला शिका.",
    ),
  ],
  costs: [
    { item: t("Racks and room insulation", "रॅक आणि खोलीचं इन्सुलेशन"), amount: 45000 },
    { item: t("Sprayer, humidifier, thermometer", "फवारणी पंप, ह्युमिडिफायर, थर्मामीटर"), amount: 18000 },
    { item: t("Drum for treating straw", "भुसा निर्जंतुक करायचा ड्रम"), amount: 12000 },
    { item: t("Spawn, straw and bags, two batches", "बियाणं, भुसा, पिशव्या (दोन बॅच)"), amount: 20000 },
    { item: t("Training and packing material", "प्रशिक्षण आणि पॅकिंग साहित्य"), amount: 15000 },
  ],
  earnings: {
    period: "month",
    unit: t("kg sold", "विक्री (किलो)"),
    units: 120,
    maxUnits: 500,
    price: 160,
    unitCost: 60,
    fixedCost: 4000,
    note: t(
      "Price is what a shop or hotel pays you, not the retail price. Selling direct in 200 g packs earns more.",
      "हा दर दुकान किंवा हॉटेल तुम्हाला देईल तो आहे, किरकोळ नाही. २०० ग्रॅमची पाकिटं थेट विकल्यास जास्त मिळतं.",
    ),
  },
  customers: [
    t("Hotels, cafés and caterers", "हॉटेल, कॅफे आणि केटरर"),
    t("Vegetable shops in towns", "शहरातली भाजी दुकानं"),
    t("Health-food buyers of dried mushroom and powder", "वाळवलेलं मशरूम आणि पावडर घेणारे ग्राहक"),
  ],
  steps: [
    {
      title: t("Ask ten buyers first", "आधी दहा ग्राहकांना विचारा"),
      body: t(
        "Visit hotels and shops with a sample packet. Write down how many kilos each would take in a week.",
        "नमुन्याचं पाकीट घेऊन हॉटेल आणि दुकानांत जा. आठवड्याला किती किलो घेतील ते लिहून घ्या.",
      ),
    },
    {
      title: t("Train for a few days", "काही दिवस प्रशिक्षण घ्या"),
      body: t(
        "Agricultural universities and KVKs teach bag filling and hygiene. Contamination ruins more beginners than prices do.",
        "कृषी विद्यापीठं आणि KVK पिशवी भरणं आणि स्वच्छता शिकवतात. नवख्यांचं नुकसान दरापेक्षा बुरशीमुळे जास्त होतं.",
      ),
    },
    {
      title: t("Run 20 test bags", "२० पिशव्यांची चाचणी घ्या"),
      body: t(
        "Treat the straw, layer it with spawn, tie the bags and keep the room dark for about two weeks.",
        "भुसा निर्जंतुक करा, बियाण्याचे थर द्या, पिशव्या बांधा आणि साधारण दोन आठवडे खोली अंधारी ठेवा.",
      ),
    },
    {
      title: t("Open, mist and pick", "पिशवी उघडा, पाणी फवारा, तोडणी करा"),
      body: t(
        "Once the bag turns white, cut it open and spray water two or three times a day. Expect two to three pickings.",
        "पिशवी पांढरी झाली की कापा आणि दिवसातून दोन-तीन वेळा पाणी फवारा. दोन ते तीन तोडे मिळतात.",
      ),
    },
    {
      title: t("Stagger the batches", "बॅच टप्प्याटप्प्याने लावा"),
      body: t(
        "Fill new bags every week so you have fresh stock for buyers all month.",
        "दर आठवड्याला नवीन पिशव्या भरा, म्हणजे महिनाभर ताजा माल देता येईल.",
      ),
    },
  ],
  licences: [
    t("FSSAI registration for packed or dried mushroom", "पॅक केलेल्या किंवा वाळवलेल्या मशरूमसाठी FSSAI नोंदणी"),
    t("Udyam (MSME) registration", "उद्यम (MSME) नोंदणी"),
  ],
  risks: [
    t(
      "Green mould spreads quickly. Remove an infected bag the same day.",
      "हिरवी बुरशी झपाट्याने पसरते. खराब पिशवी त्याच दिवशी बाहेर काढा.",
    ),
    t(
      "April and May are too hot in most districts without cooling. Plan to pause or dry stock ahead.",
      "एप्रिल-मेमध्ये बहुतेक जिल्ह्यांत कूलिंगशिवाय जमत नाही. तेव्हा थांबा किंवा आधीच वाळवून साठवा.",
    ),
  ],
  schemes: ["mudra", "pmfme", "pmegp"],
  videos: [
    {
      youtubeId: "ByJjfTrBjlQ",
      title: t("How to grow mushrooms, from Wardha", "वर्धा: कशी करायची अळिंबी शेती?"),
      language: "mr",
    },
    {
      youtubeId: "pbm1zI91F_E",
      title: t("Packing and selling mushrooms", "मशरूम पॅकेजिंग आणि विक्री"),
      language: "mr",
    },
  ],
});
