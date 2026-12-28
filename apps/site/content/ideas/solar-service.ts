import { defineIdea, t } from "../define";

export default defineIdea({
  slug: "solar-service",
  category: "service",
  title: t("Solar fitting and service", "सोलर फिटिंग आणि सर्व्हिस"),
  tagline: t(
    "Rooftops are filling up with panels. Someone has to fit them, clean them and fix them.",
    "घराघरांवर सोलर बसतंय. ते बसवायला, धुवायला आणि दुरुस्त करायला माणूस हवाच.",
  ),
  facts: {
    space: t("A small store room", "सामानासाठी छोटी खोली"),
    people: t("3 people", "३ माणसं"),
    firstSale: t("3–4 weeks", "३–४ आठवडे"),
  },
  overview: [
    t(
      "Big installers sell the system, then hire local crews to put it up. That is your way in: begin as a fitting crew, get paid per kilowatt, and learn the trade on their projects.",
      "मोठ्या कंपन्या सिस्टिम विकतात आणि बसवायला स्थानिक टीम घेतात. तुमची सुरुवात तिथूनच होते: फिटिंग टीम म्हणून काम घ्या, किलोवॅटमागे पैसे मिळवा आणि त्यांच्याच प्रोजेक्टवर काम शिका.",
    ),
    t(
      "Every system you fit also needs cleaning and yearly checks. Annual service contracts bring in money in the months when new installations are slow.",
      "बसवलेल्या प्रत्येक सिस्टिमला सफाई आणि वार्षिक तपासणी लागते. नवीन काम कमी असलेल्या महिन्यांत वार्षिक सर्व्हिस करार उपयोगी पडतात.",
    ),
  ],
  costs: [
    { item: t("Drills, crimpers and testers", "ड्रिल, क्रिंपर आणि टेस्टर"), amount: 90000 },
    { item: t("Safety harness, helmets, ladder", "सेफ्टी बेल्ट, हेल्मेट, शिडी"), amount: 35000 },
    { item: t("Installer training", "इन्स्टॉलर प्रशिक्षण"), amount: 30000 },
    { item: t("Panel cleaning kit", "पॅनेल सफाईचं साहित्य"), amount: 45000 },
    { item: t("Working capital for wages and travel", "मजुरी आणि प्रवासासाठी खेळतं भांडवल"), amount: 80000 },
  ],
  earnings: {
    period: "month",
    unit: t("kW installed", "बसवलेले किलोवॅट"),
    units: 15,
    maxUnits: 60,
    price: 5000,
    unitCost: 2500,
    fixedCost: 18000,
    note: t(
      "These are labour-only rates for a fitting crew. A typical home system is about 3 kW.",
      "हे फक्त फिटिंगच्या मजुरीचे दर आहेत. घरगुती सिस्टिम साधारण ३ किलोवॅटची असते.",
    ),
  },
  customers: [
    t("Solar companies that need local crews", "स्थानिक टीम हवी असलेल्या सोलर कंपन्या"),
    t("Homes and housing societies", "घरं आणि हाउसिंग सोसायट्या"),
    t("Farms with solar pumps, schools and small factories", "सौर पंप असलेली शेतं, शाळा आणि छोटे कारखाने"),
  ],
  steps: [
    {
      title: t("Learn to work safely at height", "उंचीवर सुरक्षित काम शिका"),
      body: t(
        "Take a rooftop solar installer course. At least one person on the team should be a qualified electrician.",
        "रूफटॉप सोलर इन्स्टॉलरचा कोर्स करा. टीममध्ये किमान एक जण पात्र इलेक्ट्रिशियन हवा.",
      ),
    },
    {
      title: t("Work under a registered vendor", "नोंदणीकृत व्हेंडरसोबत काम करा"),
      body: t(
        "Do your first ten sites for an approved installer. Photograph every finished job for your own record.",
        "पहिली दहा कामं मान्यताप्राप्त इन्स्टॉलरसाठी करा. प्रत्येक कामाचे फोटो काढून ठेवा.",
      ),
    },
    {
      title: t("Sell cleaning contracts", "सफाईचे करार विका"),
      body: t(
        "Dust cuts output. Offer a yearly plan and show the owner the meter reading before and after a wash.",
        "धुळीमुळे वीज कमी तयार होते. वार्षिक प्लॅन द्या आणि धुण्याआधी-नंतरचं मीटर रीडिंग मालकाला दाखवा.",
      ),
    },
    {
      title: t("Register in your own name", "स्वतःच्या नावाने नोंदणी करा"),
      body: t(
        "To sell subsidised systems yourself you must register as a vendor and give a bank guarantee. Do this once you have steady work.",
        "अनुदानित सिस्टिम स्वतः विकायची असेल तर व्हेंडर नोंदणी आणि बँक गॅरंटी लागते. नियमित काम सुरू झाल्यावर हे करा.",
      ),
    },
  ],
  licences: [
    t(
      "Electrical contractor licence, or a tie-up with someone who holds one",
      "इलेक्ट्रिकल कॉन्ट्रॅक्टर परवाना, किंवा परवानाधारकासोबत काम",
    ),
    t("GST registration when your turnover requires it", "उलाढालीनुसार GST नोंदणी"),
    t(
      "PM Surya Ghar vendor registration, only if you sell subsidised systems yourself",
      "PM सूर्य घर व्हेंडर नोंदणी, फक्त स्वतः अनुदानित सिस्टिम विकणार असाल तर",
    ),
  ],
  risks: [
    t(
      "A fall or a shock can end a life. Never skip the harness and never work alone.",
      "पडणं किंवा शॉक जिवावर बेतू शकतो. सेफ्टी बेल्टशिवाय आणि एकट्याने कधीही काम करू नका.",
    ),
    t(
      "Contractors may pay late. Take an advance and keep two months of wages in hand.",
      "कंपन्यांकडून पैसे उशिरा येऊ शकतात. ॲडव्हान्स घ्या आणि दोन महिन्यांची मजुरी हाताशी ठेवा.",
    ),
  ],
  schemes: ["mudra", "pmegp", "cmegp"],
  videos: [
    {
      youtubeId: "awLabTAKBPE",
      title: t("How a Tata solar dealership works", "टाटा सोलर डीलरशिप कशी घ्यायची?"),
      language: "mr",
    },
    {
      youtubeId: "JZ3UXVqcoUY",
      title: t("Starting your own solar business", "स्वतःचा सोलर व्यवसाय कसा सुरू करावा"),
      language: "hi",
    },
  ],
});
