import { defineIdea, t } from "../define";

export default defineIdea({
  slug: "drone-spraying",
  category: "service",
  title: t("Drone spraying service", "ड्रोन फवारणी सेवा"),
  tagline: t(
    "Spray an acre in minutes. Farmers pay per acre and nobody walks through pesticide.",
    "काही मिनिटांत एक एकर फवारणी. शेतकरी एकरामागे पैसे देतात आणि कुणालाही औषधातून चालावं लागत नाही.",
  ),
  facts: {
    space: t("Parking and a charging point", "गाडीची जागा आणि चार्जिंग"),
    people: t("2 people", "२ माणसं"),
    firstSale: t("2–3 months", "२–३ महिने"),
  },
  overview: [
    t(
      "Labour for spraying is hard to find in the exact week a crop needs it. A drone covers sugarcane, soybean, cotton and tur quickly, even when the field is too wet to walk in.",
      "पिकाला फवारणी हवी असते त्याच आठवड्यात मजूर मिळत नाहीत. ऊस, सोयाबीन, कापूस, तूर यावर ड्रोन झटपट फवारणी करतो, अगदी शेतात पाय ठेवता येत नसला तरी.",
    ),
    t(
      "This is a seasonal service. You may fly every day for six or seven months and very little in the rest, so plan loan instalments around that.",
      "ही हंगामी सेवा आहे. सहा-सात महिने रोज काम असेल आणि उरलेल्या महिन्यांत फार कमी. कर्जाचे हप्ते त्यानुसार ठरवा.",
    ),
  ],
  costs: [
    { item: t("10-litre agriculture drone", "१० लिटरचा कृषी ड्रोन"), amount: 550000 },
    { item: t("Extra battery sets", "जादा बॅटरी सेट"), amount: 120000 },
    { item: t("Remote pilot training and certificate", "रिमोट पायलट प्रशिक्षण आणि प्रमाणपत्र"), amount: 50000 },
    { item: t("Generator and fast charger", "जनरेटर आणि फास्ट चार्जर"), amount: 60000 },
    { item: t("Carrier for the two-wheeler, water cans", "दुचाकीचा कॅरिअर, पाण्याचे कॅन"), amount: 40000 },
    { item: t("Insurance and registration", "विमा आणि नोंदणी"), amount: 30000 },
  ],
  earnings: {
    period: "month",
    unit: t("acres sprayed", "फवारणी (एकर)"),
    units: 300,
    maxUnits: 900,
    price: 500,
    unitCost: 150,
    fixedCost: 60000,
    note: t(
      "For a working month in season. Fixed cost includes the helper and money set aside for new batteries.",
      "हंगामातल्या चालू महिन्यासाठी. ठरलेल्या खर्चात मदतनीस आणि नवीन बॅटरीसाठी बाजूला ठेवलेले पैसे धरले आहेत.",
    ),
  },
  customers: [
    t("Sugarcane, soybean and cotton farmers", "ऊस, सोयाबीन आणि कापूस शेतकरी"),
    t("Farmer producer companies and sugar factories", "शेतकरी उत्पादक कंपन्या आणि साखर कारखाने"),
    t("Agri-input shops that refer customers", "ग्राहक पाठवणारी कृषी सेवा केंद्रं"),
  ],
  steps: [
    {
      title: t("Get certified before you buy", "ड्रोन घेण्याआधी प्रमाणपत्र घ्या"),
      body: t(
        "Train at a DGCA-approved school. You will learn quickly whether you enjoy the work.",
        "DGCA मान्यताप्राप्त संस्थेत प्रशिक्षण घ्या. हे काम तुम्हाला जमतं का, हेही तिथेच कळेल.",
      ),
    },
    {
      title: t("Collect 200 acres of promises", "२०० एकरांची तोंडी बुकिंग घ्या"),
      body: t(
        "Talk to three villages and one agri shop. Offer one free demo per village.",
        "तीन गावं आणि एका कृषी दुकानाशी बोला. प्रत्येक गावात एक मोफत प्रात्यक्षिक द्या.",
      ),
    },
    {
      title: t("Choose a drone with service nearby", "जवळ सर्व्हिस असलेला ड्रोन घ्या"),
      body: t(
        "In season, a broken arm that takes 15 days to fix costs more than a cheaper drone saves.",
        "हंगामात दुरुस्तीला १५ दिवस लागले तर स्वस्त ड्रोनमुळे वाचलेल्या पैशांपेक्षा जास्त नुकसान होतं.",
      ),
    },
    {
      title: t("Plan the day by village", "गावानुसार दिवस ठरवा"),
      body: t(
        "Group nearby fields. Fly early morning and evening, when the wind is low.",
        "जवळजवळची शेतं एकत्र घ्या. वारा कमी असतो तेव्हा, पहाटे आणि संध्याकाळी उडवा.",
      ),
    },
    {
      title: t("Record every field", "प्रत्येक शेताची नोंद ठेवा"),
      body: t(
        "Note crop, product, dose and date. It protects you in a dispute and reminds you when to call again.",
        "पीक, औषध, प्रमाण आणि तारीख लिहा. वाद झाल्यास उपयोगी पडतं आणि पुन्हा कधी फोन करायचा तेही कळतं.",
      ),
    },
  ],
  licences: [
    t("DGCA Remote Pilot Certificate", "DGCA रिमोट पायलट प्रमाणपत्र"),
    t("Type-certified drone registered on Digital Sky", "डिजिटल स्कायवर नोंदणीकृत, प्रमाणित ड्रोन"),
    t("Drone insurance", "ड्रोन विमा"),
  ],
  risks: [
    t(
      "Spray can drift onto a neighbour's crop. Check wind, and don't fly when it picks up.",
      "औषध उडून शेजारच्या पिकावर जाऊ शकतं. वारा तपासा आणि वाढला तर उडवू नका.",
    ),
    t(
      "Batteries wear out and cost a lot to replace. Set money aside for every acre you spray.",
      "बॅटरी झिजतात आणि महाग असतात. प्रत्येक एकरामागे थोडे पैसे बाजूला ठेवा.",
    ),
  ],
  schemes: ["smam", "pmegp", "cmegp", "mudra"],
  videos: [
    {
      youtubeId: "DkAdxX_ILDo",
      title: t("Drone spraying as a career for young people", "ड्रोन फवारणी: तरुणांसाठी व्यवसायाची संधी"),
      language: "mr",
    },
    {
      youtubeId: "R36L-nzzAE0",
      title: t("Spraying sugarcane by drone", "उसावर ड्रोनद्वारे फवारणी"),
      language: "mr",
    },
  ],
});
