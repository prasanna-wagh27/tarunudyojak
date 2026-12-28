import { defineIdea, t } from "../define";

export default defineIdea({
  slug: "cold-pressed-oil",
  category: "food",
  title: t("Wooden-press oil mill", "लाकडी घाणा तेल"),
  tagline: t(
    "Press groundnut, safflower and sesame oil in front of the customer. Seeing it is the sales pitch.",
    "शेंगदाणा, करडई, तीळ. ग्राहकासमोर तेल काढा. तेच तुमचं मार्केटिंग.",
  ),
  facts: {
    space: t("400 sq ft, street-facing", "४०० चौ. फूट, रस्त्यालगत"),
    people: t("2 people", "२ माणसं"),
    firstSale: t("6–8 weeks", "६–८ आठवडे"),
  },
  overview: [
    t(
      "A wooden ghana turns slowly, so the oil stays cool and keeps its smell and colour. City families pay more for it than for refined oil, provided they trust where it comes from.",
      "लाकडी घाणा हळू फिरतो. त्यामुळे तेल गरम होत नाही आणि वास-रंग टिकतो. विश्वास असेल तर शहरातली कुटुंबं रिफाइंडपेक्षा जास्त पैसे देतात.",
    ),
    t(
      "Buy seed when farmers harvest, press in small lots and sell fresh. The leftover cake, or pend, goes to dairy farmers and pays part of your seed bill.",
      "सुगीत बी खरेदी करा, थोडं थोडं गाळा आणि ताजं विका. उरलेली पेंड गोठेवाले घेतात आणि त्यातून बियांचा काही खर्च निघतो.",
    ),
  ],
  costs: [
    { item: t("Motorised wooden ghana", "मोटरवर चालणारा लाकडी घाणा"), amount: 220000 },
    { item: t("Settling tanks and filter", "तेल निवळायच्या टाक्या आणि फिल्टर"), amount: 60000 },
    { item: t("Three-phase power and fitting", "थ्री-फेज वीज आणि फिटिंग"), amount: 40000 },
    { item: t("First stock of oilseed", "पहिला बियांचा साठा"), amount: 120000 },
    { item: t("Food licence, bottles and labels", "अन्न परवाना, बाटल्या आणि लेबल"), amount: 40000 },
  ],
  earnings: {
    period: "month",
    unit: t("litres sold", "विक्री (लिटर)"),
    units: 500,
    maxUnits: 2000,
    price: 340,
    unitCost: 245,
    fixedCost: 28000,
    note: t(
      "For groundnut oil. Unit cost is seed and bottle, after taking off what the oil cake earns.",
      "शेंगदाणा तेलासाठी. प्रति लिटर खर्च म्हणजे बी आणि बाटली, त्यातून पेंडीचे पैसे वजा केलेले आहेत.",
    ),
  },
  customers: [
    t("Health-conscious families in towns", "आरोग्याची काळजी घेणारी शहरी कुटुंबं"),
    t("Farmers who bring their own seed for pressing", "स्वतःचं बी गाळून घेणारे शेतकरी"),
    t("Organic shops and sweet makers", "ऑरगॅनिक दुकानं आणि मिठाईवाले"),
  ],
  steps: [
    {
      title: t("Count the demand", "मागणी मोजा"),
      body: t(
        "Find 50 families who will take 3 litres a month. That order alone keeps a small ghana busy for days.",
        "महिन्याला ३ लिटर घेणारी ५० कुटुंबं शोधा. एवढ्या ऑर्डरवर छोटा घाणा काही दिवस चालतो.",
      ),
    },
    {
      title: t("See three machines running", "तीन मशीन चालू स्थितीत बघा"),
      body: t(
        "Carry your own 10 kg of seed and weigh the oil that comes out. Don't buy from a brochure.",
        "स्वतःचं १० किलो बी घेऊन जा आणि निघालेलं तेल मोजा. माहितीपत्रक बघून मशीन घेऊ नका.",
      ),
    },
    {
      title: t("Choose a spot people walk past", "वर्दळीची जागा निवडा"),
      body: t(
        "A glass front near a market lets passers-by watch the ghana turn. That builds trust faster than an advert.",
        "बाजाराजवळ काचेचं दुकान घ्या. फिरणारा घाणा बघून जाहिरातीपेक्षा लवकर विश्वास बसतो.",
      ),
    },
    {
      title: t("Let the oil settle", "तेल निवळू द्या"),
      body: t(
        "Rest it for two to three days, filter, then bottle. Cloudy oil brings complaints.",
        "दोन-तीन दिवस निवळू द्या, गाळा, मग बाटलीत भरा. गढूळ तेलाची तक्रार येते.",
      ),
    },
    {
      title: t("Sell a monthly plan", "महिन्याचा प्लॅन विका"),
      body: t(
        "Deliver on a fixed date and take back empty cans. Repeat orders matter more than walk-ins.",
        "ठरलेल्या तारखेला घरपोच द्या आणि रिकामे डबे परत घ्या. येणाऱ्या-जाणाऱ्यांपेक्षा नेहमीचे ग्राहक महत्त्वाचे.",
      ),
    },
  ],
  licences: [
    t("FSSAI registration or licence, depending on turnover", "उलाढालीनुसार FSSAI नोंदणी किंवा परवाना"),
    t("Legal Metrology registration for bottles you pack", "पॅक बाटल्यांसाठी वैधमापन नोंदणी"),
    t("Udyam (MSME) registration", "उद्यम (MSME) नोंदणी"),
  ],
  risks: [
    t(
      "Mixing in cheap oil is illegal and will finish your name. Test a sample regularly and display the report.",
      "स्वस्त तेल मिसळणं बेकायदेशीर आहे आणि नाव कायमचं जातं. नमुना नियमित तपासा आणि रिपोर्ट दुकानात लावा.",
    ),
    t(
      "Groundnut prices rise after the season. Without storage money your margin disappears.",
      "हंगामानंतर शेंगदाणा महागतो. साठ्यासाठी पैसे नसतील तर नफा उरत नाही.",
    ),
  ],
  schemes: ["pmfme", "pmegp", "cmegp", "mudra"],
  videos: [
    {
      youtubeId: "1pOEXzKAaVY",
      title: t("A wooden-press oil success story", "लाकडी घाणा तेल उद्योगाची यशोगाथा"),
      language: "mr",
    },
    {
      youtubeId: "OGNXQ-CCghk",
      title: t("The story of wooden-press oil", "लाकडी घाण्याच्या तेलाची गोष्ट"),
      language: "mr",
    },
  ],
});
