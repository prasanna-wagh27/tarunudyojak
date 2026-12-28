import { defineIdea, t } from "../define";

export default defineIdea({
  slug: "tiffin-service",
  category: "food",
  title: t("Home tiffin service", "घरगुती डबा सेवा"),
  tagline: t(
    "Cook once, deliver to forty regulars. Students and workers away from home pay by the month.",
    "एकदा स्वयंपाक, चाळीस नेहमीचे ग्राहक. घरापासून दूर राहणारे विद्यार्थी आणि कामगार महिन्याचे पैसे देतात.",
  ),
  facts: {
    space: t("Your own kitchen", "घरचं स्वयंपाकघर"),
    people: t("2 people", "२ माणसं"),
    firstSale: t("1–2 weeks", "१–२ आठवडे"),
  },
  overview: [
    t(
      "Colleges, coaching classes, hospitals and industrial areas are full of people who want plain home food twice a day. They don't want variety as much as they want the dabba to arrive on time, every day.",
      "कॉलेज, क्लासेस, हॉस्पिटल आणि एमआयडीसीच्या भागात रोज दोन वेळचं साधं घरगुती जेवण हवं असणारे खूप लोक असतात. त्यांना रोज नवीन पदार्थ नको असतात; डबा रोज वेळेवर हवा असतो.",
    ),
    t(
      "Monthly plans make this business steady. You know tomorrow's headcount today, so you buy the right quantity and waste very little.",
      "महिन्याच्या प्लॅनमुळे हा व्यवसाय स्थिर राहतो. उद्या किती डबे लागणार हे आजच माहीत असतं, त्यामुळे खरेदी मोजकी होते आणि अन्न वाया जात नाही.",
    ),
  ],
  costs: [
    { item: t("Large cooking vessels", "मोठी भांडी"), amount: 18000 },
    { item: t("Commercial burner and gas", "मोठी शेगडी आणि गॅस"), amount: 12000 },
    { item: t("40 steel tiffin boxes", "४० स्टीलचे डबे"), amount: 14000 },
    { item: t("Groceries for the first 15 days", "पहिल्या १५ दिवसांचा किराणा"), amount: 20000 },
    { item: t("Food registration and leaflets", "अन्न नोंदणी आणि पत्रकं"), amount: 6000 },
  ],
  earnings: {
    period: "month",
    unit: t("monthly customers", "मासिक ग्राहक"),
    units: 40,
    maxUnits: 120,
    price: 3000,
    unitCost: 1900,
    fixedCost: 12000,
    note: t(
      "Unit cost is groceries, gas and packing for one customer for a month. Fixed cost is a helper and delivery fuel.",
      "प्रति ग्राहक खर्च म्हणजे एका महिन्याचा किराणा, गॅस आणि पॅकिंग. ठरलेला खर्च म्हणजे मदतनीस आणि डिलिव्हरीचं पेट्रोल.",
    ),
  },
  customers: [
    t("Hostel and PG students", "हॉस्टेल आणि पीजीमधले विद्यार्थी"),
    t("Workers in industrial areas", "एमआयडीसीतले कामगार"),
    t("Working couples and elderly people living alone", "नोकरी करणारी जोडपी आणि एकटे राहणारे ज्येष्ठ"),
  ],
  steps: [
    {
      title: t("Pick one small area", "एकच छोटा भाग निवडा"),
      body: t(
        "Choose a hostel lane or factory gate within 3 km. Ask 20 people what they pay now and what they complain about.",
        "३ किमीच्या आतली हॉस्टेलची गल्ली किंवा कारखान्याचं गेट निवडा. २० लोकांना विचारा: आता किती देता आणि तक्रार काय आहे?",
      ),
    },
    {
      title: t("Fix a weekly menu", "आठवड्याचा मेनू ठरवा"),
      body: t(
        "Seven simple days: poli, bhaji, dal, rice. Weigh each portion and write down its cost before you set a price.",
        "सात दिवस, साधं जेवण: पोळी, भाजी, वरण, भात. किंमत ठरवण्याआधी प्रत्येक वाटीचं वजन आणि खर्च लिहून काढा.",
      ),
    },
    {
      title: t("Sell a 3-day trial", "३ दिवसांची ट्रायल विका"),
      body: t(
        "Charge for the trial. People who pay for three days are far more likely to take a month than people who eat free.",
        "ट्रायलचे पैसे घ्या. तीन दिवसांचे पैसे देणारा माणूस महिना लावण्याची शक्यता फुकट खाणाऱ्यापेक्षा जास्त असते.",
      ),
    },
    {
      title: t("Take the month in advance", "महिन्याचे पैसे आगाऊ घ्या"),
      body: t(
        "Collect by UPI on the 1st. Keep two boxes per customer so one is being washed while the other is out.",
        "१ तारखेला UPI वर पैसे घ्या. प्रत्येक ग्राहकामागे दोन डबे ठेवा: एक धुवायला, एक डिलिव्हरीला.",
      ),
    },
    {
      title: t("Add a second route at 40 customers", "४० ग्राहक झाले की दुसरा मार्ग"),
      body: t(
        "Don't stretch one delivery round past 45 minutes. Start a second route with a part-time rider instead.",
        "एक फेरी ४५ मिनिटांपेक्षा लांबवू नका. त्याऐवजी पार्ट-टाइम मुलगा घेऊन दुसरा मार्ग सुरू करा.",
      ),
    },
  ],
  licences: [
    t("FSSAI food registration", "FSSAI अन्न नोंदणी"),
    t("Udyam (MSME) registration, free of charge", "उद्यम (MSME) नोंदणी, मोफत"),
  ],
  risks: [
    t(
      "Customers leave during vacations. Keep a mix of students and working people.",
      "सुट्ट्यांमध्ये विद्यार्थी ग्राहक कमी होतात. विद्यार्थी आणि नोकरदार, दोन्ही ठेवा.",
    ),
    t(
      "Vegetable prices jump in the monsoon. Keep the menu flexible enough to swap a costly bhaji.",
      "पावसाळ्यात भाज्या महागतात. महाग भाजी बदलता येईल असा मेनू ठेवा.",
    ),
  ],
  schemes: ["mudra", "pmegp"],
  videos: [
    {
      youtubeId: "aPbpECNWabU",
      title: t("A home tiffin business in Nashik", "नाशिकमधला घरगुती टिफिन व्यवसाय"),
      language: "hi",
    },
    {
      youtubeId: "bJ_0vkxK91k",
      title: t("Home tiffin service", "घरगुती टिफिन सर्व्हिस"),
      language: "mr",
    },
  ],
});
