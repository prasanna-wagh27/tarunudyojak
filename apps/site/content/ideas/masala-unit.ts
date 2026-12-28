import { defineIdea, t } from "../define";

export default defineIdea({
  slug: "masala-unit",
  category: "food",
  title: t("Masala making unit", "मसाला उद्योग"),
  tagline: t(
    "Kanda-lasun, goda, kala. Every district has its own masala, and people pay for the taste they grew up with.",
    "कांदा-लसूण, गोडा, काळा. प्रत्येक जिल्ह्याचा स्वतःचा मसाला आहे आणि लहानपणीच्या चवीसाठी लोक पैसे देतात.",
  ),
  facts: {
    space: t("300 sq ft", "३०० चौ. फूट"),
    people: t("2–3 people", "२–३ माणसं"),
    firstSale: t("4–6 weeks", "४–६ आठवडे"),
  },
  overview: [
    t(
      "Large brands sell the same masala across the country. A small unit wins on a regional recipe, fresh grinding and a face people know.",
      "मोठे ब्रँड देशभर एकच मसाला विकतात. छोटा उद्योग जिंकतो तो गावच्या रेसिपीवर, ताज्या कुटाईवर आणि ओळखीच्या चेहऱ्यावर.",
    ),
    t(
      "You can earn two ways with the same machine: sell your own packets, and grind customers' chillies for a per-kilo charge during the summer season.",
      "एकाच मशीनवर दोन प्रकारे कमाई होते: स्वतःची पाकिटं विका, आणि उन्हाळ्यात लोकांच्या मिरच्या किलोमागे पैसे घेऊन कुटून द्या.",
    ),
  ],
  costs: [
    { item: t("Pounding or grinding machine", "कांडप किंवा दळण मशीन"), amount: 85000 },
    { item: t("Roaster", "भाजणी मशीन"), amount: 45000 },
    { item: t("Weighing scale and sealer", "वजनकाटा आणि सीलिंग मशीन"), amount: 25000 },
    { item: t("Power connection and wiring", "वीज जोडणी आणि वायरिंग"), amount: 30000 },
    { item: t("Chillies and whole spices", "मिरची आणि खडे मसाले"), amount: 90000 },
    { item: t("Food licence, labels and pouches", "अन्न परवाना, लेबल आणि पाऊच"), amount: 25000 },
  ],
  earnings: {
    period: "month",
    unit: t("kg sold", "विक्री (किलो)"),
    units: 400,
    maxUnits: 1500,
    price: 420,
    unitCost: 310,
    fixedCost: 22000,
    note: t(
      "Price is an average across shop and direct sales. Buy chillies in the harvest season and your unit cost drops.",
      "हा दुकान आणि थेट विक्रीचा सरासरी दर आहे. हंगामात मिरची घेतली तर प्रति किलो खर्च कमी होतो.",
    ),
  },
  customers: [
    t("Families buying a year's masala in summer", "उन्हाळ्यात वर्षाचा मसाला घेणारी कुटुंबं"),
    t("Grocery shops, khanavals and hotels", "किराणा दुकानं, खानावळी आणि हॉटेल"),
    t("Marathi families in other cities, by courier", "इतर शहरांतली मराठी कुटुंबं, कुरिअरने"),
  ],
  steps: [
    {
      title: t("Perfect one masala", "एकच मसाला परिपूर्ण करा"),
      body: t(
        "Start with your family's best recipe. Write exact weights so that every batch tastes the same.",
        "घरच्या सर्वोत्तम रेसिपीपासून सुरुवात करा. नेमकी वजनं लिहा, म्हणजे प्रत्येक बॅचची चव सारखी येईल.",
      ),
    },
    {
      title: t("Sell 25 kg before buying machines", "मशीन घेण्याआधी २५ किलो विका"),
      body: t(
        "Have it pounded at a local kandap centre. If people reorder, buy the machine.",
        "जवळच्या कांडप केंद्रावर कुटून घ्या. लोकांनी पुन्हा मागितला, तरच मशीन घ्या.",
      ),
    },
    {
      title: t("Set up clean and dry", "स्वच्छ आणि कोरडी जागा तयार करा"),
      body: t(
        "Separate raw and finished goods. Moisture is the enemy, so seal packets on the day you grind.",
        "कच्चा आणि तयार माल वेगळा ठेवा. ओलावा हा शत्रू आहे, म्हणून कुटलेल्या दिवशीच पाकिटं सील करा.",
      ),
    },
    {
      title: t("Get the label right", "लेबल नीट करा"),
      body: t(
        "Licence number, ingredients, net weight, price, batch and dates must all be on the pack.",
        "परवाना क्रमांक, घटक, निव्वळ वजन, किंमत, बॅच आणि तारखा पाकिटावर असायलाच हव्यात.",
      ),
    },
    {
      title: t("Book the summer early", "उन्हाळ्याची ऑर्डर आधीच घ्या"),
      body: t(
        "Take yearly masala orders in February. Most of the season's sales happen between March and May.",
        "वर्षाच्या मसाल्याची ऑर्डर फेब्रुवारीत घ्या. हंगामातली बहुतेक विक्री मार्च ते मेमध्ये होते.",
      ),
    },
  ],
  licences: [
    t("FSSAI registration or licence, depending on turnover", "उलाढालीनुसार FSSAI नोंदणी किंवा परवाना"),
    t("Legal Metrology registration for packed goods", "पॅक मालासाठी वैधमापन नोंदणी"),
    t("Udyam (MSME) registration", "उद्यम (MSME) नोंदणी"),
  ],
  risks: [
    t(
      "Chilli prices swing a lot. Don't promise shops one price for the whole year.",
      "मिरचीचे दर खूप वर-खाली होतात. दुकानदारांना वर्षभर एकच दर देण्याचं वचन देऊ नका.",
    ),
    t(
      "Shops ask for credit. Limit it to one unpaid bill per shop.",
      "दुकानदार उधारी मागतात. एका दुकानाला एकाच बिलाची उधारी ठेवा.",
    ),
  ],
  schemes: ["pmfme", "pmegp", "cmegp", "mudra"],
  videos: [
    {
      youtubeId: "AqpjU9cd-WE",
      title: t("A young masala maker in Khultabad", "खुलताबादच्या तरुणाचा मसाला उद्योग"),
      language: "mr",
    },
    {
      youtubeId: "AVD4gBSeq2U",
      title: t("A chilli pounding machine at work", "मिरची कांडप यंत्र कसं चालतं"),
      language: "mr",
    },
  ],
});
