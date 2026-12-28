import { defineIdea, t } from "../define";

export default defineIdea({
  slug: "goat-farming",
  category: "farm",
  title: t("Goat farming", "शेळीपालन"),
  tagline: t(
    "Twenty Osmanabadi does and one good buck. Slow in the first year, steady after that.",
    "वीस उस्मानाबादी शेळ्या आणि एक चांगला बोकड. पहिलं वर्ष संथ, पुढे स्थिर.",
  ),
  facts: {
    space: t("Shed and half an acre of fodder", "शेड आणि अर्धा एकर चारा"),
    people: t("1–2 people", "१–२ माणसं"),
    firstSale: t("10–12 months", "१०–१२ महिने"),
  },
  overview: [
    t(
      "Osmanabadi goats belong to Marathwada. They handle heat, eat a wide range of fodder and often give twins. Demand for goat meat stays strong all year and peaks around festivals.",
      "उस्मानाबादी ही मराठवाड्याची जात. ऊन सहन करते, अनेक प्रकारचा चारा खाते आणि बऱ्याचदा जुळी पिल्लं देते. मटणाला वर्षभर मागणी असते आणि सणासुदीला ती वाढते.",
    ),
    t(
      "Money comes from selling well-grown kids by weight, not from the number of goats you own. Your real job is keeping kids alive for the first three months.",
      "पैसे येतात ते चांगली वाढलेली पिल्लं वजनावर विकून, शेळ्यांच्या संख्येवरून नाही. पहिले तीन महिने पिल्लं जगवणं हेच खरं काम आहे.",
    ),
  ],
  costs: [
    { item: t("20 does", "२० शेळ्या"), amount: 180000 },
    { item: t("1 breeding buck", "१ पैदाशीचा बोकड"), amount: 15000 },
    { item: t("Raised, airy shed", "उंच, हवेशीर शेड"), amount: 90000 },
    { item: t("Fodder and feed to begin with", "सुरुवातीचा चारा आणि खुराक"), amount: 35000 },
    { item: t("Vaccines, medicine and insurance", "लसीकरण, औषधं आणि विमा"), amount: 20000 },
  ],
  earnings: {
    period: "year",
    unit: t("kids sold in a year", "वर्षात विकलेली पिल्लं"),
    units: 28,
    maxUnits: 100,
    price: 6500,
    unitCost: 2200,
    fixedCost: 45000,
    note: t(
      "Based on 20 does and some losses. Your own labour is not counted as a cost here.",
      "२० शेळ्या आणि काही मरतूक धरून. तुमची स्वतःची मजुरी यात धरलेली नाही.",
    ),
  },
  customers: [
    t("Butchers and livestock traders", "खाटीक आणि जनावरांचे व्यापारी"),
    t("Farmers starting their own herd", "स्वतःचं शेळीपालन सुरू करणारे शेतकरी"),
    t("Families buying for Bakri Eid and jatra", "बकरी ईद आणि जत्रेसाठी घेणारी कुटुंबं"),
  ],
  steps: [
    {
      title: t("Grow fodder first", "आधी चारा लावा"),
      body: t(
        "Plant subabul, shevri or lucerne three months before the goats arrive. Bought fodder eats the profit.",
        "शेळ्या येण्याच्या तीन महिने आधी सुबाभूळ, शेवरी किंवा लसूणघास लावा. विकतचा चारा नफा खातो.",
      ),
    },
    {
      title: t("Build a dry shed", "कोरडी शेड बांधा"),
      body: t(
        "Keep the floor raised and the walls open for air. Allow roughly 10–12 sq ft for each adult goat.",
        "जमीन उंच आणि बाजू हवेशीर ठेवा. प्रत्येक मोठ्या शेळीला साधारण १०–१२ चौ. फूट जागा द्या.",
      ),
    },
    {
      title: t("Buy from farms, not only the bazaar", "फक्त बाजारातून नाही, फार्मवरून घ्या"),
      body: t(
        "Pick young does with known history. Keep new animals separate for two to three weeks.",
        "माहिती असलेल्या तरुण शेळ्या निवडा. नवीन जनावरं दोन-तीन आठवडे वेगळी ठेवा.",
      ),
    },
    {
      title: t("Follow the vaccine calendar", "लसीकरणाचं वेळापत्रक पाळा"),
      body: t(
        "Ask the government vet for the PPR and ET schedule. Write the dates on the shed wall.",
        "सरकारी पशुवैद्यकांकडून PPR आणि ET लसींचं वेळापत्रक घ्या. तारखा शेडच्या भिंतीवर लिहा.",
      ),
    },
    {
      title: t("Sell by weight", "वजनावर विका"),
      body: t(
        "Buy a hanging scale. Traders who guess the weight by eye rarely guess in your favour.",
        "लटकवायचा वजनकाटा घ्या. नजरेने वजन सांगणारा व्यापारी सहसा तुमच्या फायद्याचं सांगत नाही.",
      ),
    },
  ],
  licences: [
    t("Ask your Gram Panchayat about permission for the shed", "शेडच्या परवानगीबद्दल ग्रामपंचायतीत विचारा"),
    t("Livestock insurance with ear tags", "कानातल्या बिल्ल्यासह पशुधन विमा"),
  ],
  risks: [
    t(
      "Disease can sweep a herd in days. Vaccinate before the monsoon and isolate sick animals.",
      "रोग काही दिवसांत कळपभर पसरतो. पावसाळ्याआधी लस द्या आणि आजारी जनावर वेगळं करा.",
    ),
    t(
      "There is almost no income in the first 10 months. Keep household money separate.",
      "पहिले १० महिने उत्पन्न जवळजवळ नसतं. घरखर्चाचे पैसे वेगळे ठेवा.",
    ),
  ],
  schemes: ["mudra", "nlm"],
  videos: [
    {
      youtubeId: "1wauolfra2o",
      title: t("Ahilaji Kasar: a goat farmer since age 20", "अहिलाजी कासार: २० व्या वर्षापासून शेळीपालन"),
      language: "mr",
    },
    {
      youtubeId: "SyvZBzaTxp0",
      title: t("Inside an Osmanabadi goat farm", "उस्मानाबादी शेळी फार्मची माहिती"),
      language: "mr",
    },
  ],
});
