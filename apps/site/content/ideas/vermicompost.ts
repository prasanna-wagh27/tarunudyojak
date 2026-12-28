import { defineIdea, t } from "../define";

export default defineIdea({
  slug: "vermicompost",
  category: "farm",
  title: t("Vermicompost unit", "गांडूळ खत प्रकल्प"),
  tagline: t(
    "Turn dung and crop waste into manure that nurseries and orchards buy by the bag.",
    "शेण आणि पालापाचोळ्यातून असं खत, जे नर्सरी आणि फळबागा पोत्याने घेतात.",
  ),
  facts: {
    space: t("1,000 sq ft of shade", "१,००० चौ. फूट सावली"),
    people: t("1 person, part-time", "१ माणूस, अर्धवेळ"),
    firstSale: t("2–3 months", "२–३ महिने"),
  },
  overview: [
    t(
      "Earthworms eat half-rotted dung and farm waste and leave behind fine, dark manure. The work is light: keep the beds moist, shaded and free of ants, and harvest every two months or so.",
      "अर्धवट कुजलेलं शेण आणि शेतातला कचरा गांडुळं खातात आणि बारीक, काळं खत तयार होतं. काम हलकं आहे: वाफे ओले आणि सावलीत ठेवायचे, मुंग्यांपासून जपायचे आणि साधारण दर दोन महिन्यांनी खत काढायचं.",
    ),
    t(
      "Start this as a side income, not a salary. Money improves when you sell small packed bags to home gardeners and nurseries, and when you sell worms to other new units.",
      "याकडे पगार म्हणून नाही, जोडधंदा म्हणून बघा. घरगुती बागा आणि नर्सरींना छोट्या पिशव्या विकल्या आणि नवीन प्रकल्पांना गांडुळं विकली की कमाई वाढते.",
    ),
  ],
  costs: [
    { item: t("8 HDPE vermibeds", "८ एचडीपीई बेड"), amount: 20000 },
    { item: t("40 kg earthworms", "४० किलो गांडुळं"), amount: 16000 },
    { item: t("Shade-net shed", "शेडनेटचं छप्पर"), amount: 30000 },
    { item: t("Dung and crop residue", "शेण आणि पालापाचोळा"), amount: 14000 },
    { item: t("Sieve, tools and bags", "चाळणी, अवजारं आणि पिशव्या"), amount: 15000 },
  ],
  earnings: {
    period: "month",
    unit: t("kg of manure sold", "विकलेलं खत (किलो)"),
    units: 1700,
    maxUnits: 6000,
    price: 10,
    unitCost: 4,
    fixedCost: 3000,
    note: t(
      "Bulk manure sells for less and 5 kg packed bags for more. Move the price to see how much packing matters.",
      "घाऊक खताला दर कमी आणि ५ किलोच्या पिशवीला जास्त मिळतो. दर बदलून पाहा, पॅकिंगने किती फरक पडतो ते कळेल.",
    ),
  },
  customers: [
    t("Nurseries and landscapers", "नर्सरी आणि बाग तयार करणारे"),
    t("Grape, pomegranate and vegetable growers", "द्राक्ष, डाळिंब आणि भाजीपाला शेतकरी"),
    t("Home and terrace gardeners in cities", "शहरातले घरगुती आणि गच्चीवरचे बागप्रेमी"),
  ],
  steps: [
    {
      title: t("Get trained at your KVK", "KVK मध्ये प्रशिक्षण घ्या"),
      body: t(
        "Krishi Vigyan Kendras run short courses. See a working unit before you buy a single worm.",
        "कृषी विज्ञान केंद्रात छोटे कोर्स असतात. गांडुळं विकत घेण्याआधी चालू प्रकल्प बघून या.",
      ),
    },
    {
      title: t("Fix your dung supply", "शेणाचा पुरवठा पक्का करा"),
      body: t(
        "Eight beds need several tonnes per cycle. Agree a rate with two dairy farmers, not one.",
        "आठ बेडला प्रत्येक फेरीत काही टन शेण लागतं. एक नाही, दोन गोठेवाल्यांशी दर ठरवा.",
      ),
    },
    {
      title: t("Pre-rot, then add worms", "आधी कुजवा, मग गांडुळं सोडा"),
      body: t(
        "Fresh dung heats up and kills worms. Let it cool for 15–20 days, then add them.",
        "ताजं शेण तापतं आणि गांडुळं मरतात. १५–२० दिवस थंड होऊ द्या, मग गांडुळं सोडा.",
      ),
    },
    {
      title: t("Harvest and sieve", "खत काढा आणि चाळा"),
      body: t(
        "Stop watering for a few days so the worms move down. Collect the top layer, sieve it and bag it.",
        "काही दिवस पाणी बंद करा म्हणजे गांडुळं खाली जातात. वरचा थर काढा, चाळा आणि पिशव्या भरा.",
      ),
    },
    {
      title: t("Test it and print the result", "तपासणी करून निकाल छापा"),
      body: t(
        "A lab report on the bag lets you charge more than unbranded manure sold loose.",
        "पिशवीवर लॅबचा रिपोर्ट असेल तर सुट्या खतापेक्षा जास्त दर मिळतो.",
      ),
    },
  ],
  licences: [
    t("Udyam (MSME) registration", "उद्यम (MSME) नोंदणी"),
    t(
      "Ask the district agriculture office about the fertiliser licence before selling packed, branded manure",
      "ब्रँडेड पिशव्या विकण्याआधी जिल्हा कृषी कार्यालयात खत परवान्याबद्दल विचारा",
    ),
  ],
  risks: [
    t(
      "Heat above about 35 °C slows worms down or kills them. Shade and water matter most from March to May.",
      "साधारण ३५ °C च्या वर गांडुळं मंदावतात किंवा मरतात. मार्च ते मे सावली आणि पाणी सर्वात महत्त्वाचं.",
    ),
    t(
      "Buyers are seasonal. Line up nurseries before your first harvest.",
      "मागणी हंगामी असते. पहिलं खत निघण्याआधी नर्सरींशी बोलून ठेवा.",
    ),
  ],
  schemes: ["mudra", "pmegp"],
  videos: [
    {
      youtubeId: "Oao0dk5bi-I",
      title: t(
        "Vermicompost project, Dapoli agricultural university",
        "गांडूळखत निर्मिती प्रकल्प, दापोली कृषी विद्यापीठ",
      ),
      language: "mr",
    },
    {
      youtubeId: "p2RhVRQ4La0",
      title: t("How vermicompost is made", "गांडूळ खत निर्मितीची पूर्ण माहिती"),
      language: "mr",
    },
  ],
});
