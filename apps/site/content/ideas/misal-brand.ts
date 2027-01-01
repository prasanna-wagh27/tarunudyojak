import { defineIdea, t } from "../define";

export default defineIdea({
  slug: "misal-brand",
  category: "food",
  title: t("Everyday misal brand", "'ठसका' मिसळ ब्रँड"),
  tagline: t(
    "Not a heavy, oily Sunday plate 20 km away. A clean counter near offices and colleges that people can eat at every day.",
    "रविवारी वीस किलोमीटर लांबची तेलकट मिसळ नाही. ऑफिस आणि कॉलेजजवळचा स्वच्छ, रोजचा मिसळ काउंटर.",
  ),
  facts: {
    space: t("100 sq ft", "१०० चौ. फूट"),
    people: t("2–3 people", "२–३ माणसं"),
    firstSale: t("4–6 weeks", "४–६ आठवडे"),
  },
  overview: [
    t(
      "Most misal is a Sunday outing: a long drive and a plate so oily that nobody wants it again on Monday. Make it lighter and cleaner, put it where people already are, and it becomes an everyday meal.",
      "मिसळ म्हणजे बहुतेकदा रविवारचा बेत. लांबचा प्रवास आणि पोट जड करणारी तेलकट प्लेट, जी सोमवारी पुन्हा नको वाटते. तीच मिसळ हलकी, स्वच्छ आणि ऑफिसजवळ मिळाली, तर ती रोज खाता येते.",
    ),
    t(
      "The promise is simple: the farsan stays crunchy till the last bite. At an ₹80 average, just 65 plates a day bring about ₹1.56 lakh a month. The Sunday crowd is a bonus. The business is the customer who returns on weekdays.",
      "वचन साधं आहे: शेवटच्या घासापर्यंत कुरकुरीत फरसाण. सरासरी ८० रुपयांच्या फक्त ६५ प्लेट्स रोज, म्हणजे महिन्याला साधारण १.५६ लाखांची विक्री. खरा खेळ रविवारच्या गर्दीचा नाही, रोज परत येणाऱ्या ग्राहकाचा आहे.",
    ),
  ],
  plan: [
    {
      title: t("The name: ठसका", "नाव: ठसका"),
      body: t(
        "Thaska is the kick that catches your throat. In the logo, the letter ठ is a steaming bowl of tarri with a green chilli on top.",
        "छोटं, आणि ऐकताच तोंडाला पाणी सुटणारं. लोगोमधला 'ठ' म्हणजे वाफाळत्या तर्रीची वाटी, वरून एक हिरवी मिरची.",
      ),
    },
    {
      title: t("The counter: open glass", "काउंटर: काचेचा, ओपन"),
      body: t(
        "Not a big hotel, just 100 sq ft. The hot rassa is poured in front of the customer. Food people can see being made sells better.",
        "मोठं हॉटेल नाही, फक्त १०० चौ. फूट. गरमागरम रस्सा ग्राहकासमोर ओतायचा. जे समोर ताजं बनताना दिसतं, तेच जास्त विकलं जातं.",
      ),
    },
    {
      title: t("The menu: three moods", "मेनू: तीन मूड, तीन मिसळ"),
      body: t(
        "Mild Puneri, Nashik black masala and fiery Kolhapuri. Nothing else. Work stays simple and the taste stays the same.",
        "पुणेरी सौम्य, नाशिकचा काळा मसाला आणि कोल्हापुरी झणझणीत. वीस आयटमचा गोंधळ नाही. काम सोपं, चव कायम सारखी.",
      ),
    },
    {
      title: t("The twist: a glass of tarri", "ट्विस्ट: तर्रीचा ग्लास"),
      body: t(
        "Extra tarri comes in a small steel glass with a tag: “Puneri or Kolhapuri? Sip first, then argue!” Friends take the photo and tag each other, and your marketing is free.",
        "एक्स्ट्रा तर्री छोट्या स्टीलच्या ग्लासमध्ये. त्यावर टॅग: 'पुणेरी की कोल्हापुरी? आधी घोट घ्या, मग भांडा!' मित्र फोटो काढून एकमेकांना टॅग करतील. मार्केटिंग फ्रीमध्ये.",
      ),
    },
    {
      title: t("The repeat: a loyalty card", "रिपीट: लॉयल्टी कार्ड"),
      body: t(
        "Eat seven, the eighth is free. A plain paper card and a stamp are enough.",
        "सात मिसळ खा, आठवी फ्री. साधं कागदी कार्ड आणि एक शिक्का पुरेसा.",
      ),
    },
    {
      title: t("Sunday: the family pack", "रविवार: फॅमिली पॅक"),
      body: t(
        "A pack for four, pre-ordered on WhatsApp and delivered home. Hot rassa and crunchy farsan are packed separately.",
        "चार जणांचा पॅक, व्हॉट्सॲपवर आधी ऑर्डर, थेट घरी. गरम रस्सा आणि कुरकुरीत फरसाण वेगवेगळं पॅक.",
      ),
    },
  ],
  costs: [
    { item: t("Open glass counter and name board", "काचेचा ओपन काउंटर आणि बोर्ड"), amount: 90000 },
    {
      item: t("Gas stove, large vessels and rassa warmer", "गॅस शेगडी, मोठी भांडी आणि रस्सा वॉर्मर"),
      amount: 40000,
    },
    { item: t("Steel plates, bowls and small glasses", "स्टीलच्या प्लेट्स, वाट्या आणि छोटे ग्लास"), amount: 20000 },
    {
      item: t("Farsan, pav, matki and masala for 10 days", "१० दिवसांचं फरसाण, पाव, मटकी आणि मसाले"),
      amount: 25000,
    },
    { item: t("Logo, tags and loyalty cards", "लोगो, टॅग आणि लॉयल्टी कार्ड"), amount: 12000 },
    { item: t("Registration and family pack boxes", "नोंदणी आणि फॅमिली पॅकचे डबे"), amount: 8000 },
  ],
  earnings: {
    period: "month",
    unit: t("plates a month", "महिन्याच्या प्लेट्स"),
    units: 1950,
    maxUnits: 4500,
    price: 80,
    unitCost: 38,
    fixedCost: 55000,
    note: t(
      "1,950 plates is 65 a day for 30 days. Unit cost is farsan, pav, matki, masala and gas. Fixed cost is rent, electricity and staff.",
      "१,९५० प्लेट्स म्हणजे रोज ६५, महिन्याचे ३० दिवस. एकामागे खर्च म्हणजे फरसाण, पाव, मटकी, मसाले आणि गॅस. ठरलेला खर्च म्हणजे भाडं, लाईट बिल आणि स्टाफचा पगार.",
    ),
  },
  customers: [
    t("Office staff who want a quick breakfast or lunch", "पटकन नाश्ता किंवा जेवण हवं असलेले ऑफिसमधले लोक"),
    t("College students who come in groups", "ग्रुपने येणारे कॉलेजचे विद्यार्थी"),
    t("Families who order the Sunday pack", "रविवारचा फॅमिली पॅक मागवणारी कुटुंबं"),
  ],
  steps: [
    {
      title: t("Fix three recipes", "तीन रेसिपी पक्क्या करा"),
      body: t(
        "Weigh every masala and write it down. Feed 20 people who will be honest, and change it until they ask for more.",
        "प्रत्येक मसाला वजन करून लिहून ठेवा. खरं सांगणाऱ्या २० लोकांना खाऊ घाला. ते पुन्हा मागेपर्यंत चव सुधारा.",
      ),
    },
    {
      title: t("Count people before you rent", "जागा घेण्याआधी माणसं मोजा"),
      body: t(
        "Stand near the office or college gate from 8 to 11 am on three weekdays. Rent only where the crowd walks past daily.",
        "ऑफिस किंवा कॉलेजच्या गेटजवळ तीन दिवस सकाळी ८ ते ११ उभे राहा. जिथून रोज गर्दी जाते, तिथेच जागा घ्या.",
      ),
    },
    {
      title: t("Set up the counter for pouring", "रस्सा समोर दिसेल असा काउंटर लावा"),
      body: t(
        "Farsan in closed jars on one side, hot rassa in the middle, payment at the end. The farsan goes on last.",
        "एका बाजूला बंद बरणीत फरसाण, मध्ये गरम रस्सा, शेवटी पेमेंट. फरसाण सगळ्यात शेवटी घाला, म्हणजे कुरकुरीत राहतं.",
      ),
    },
    {
      title: t("Open with the tarri glass", "तर्रीच्या ग्लासने सुरुवात करा"),
      body: t(
        "Give every table the tagged glass from day one. Put your Instagram name on the tag.",
        "पहिल्या दिवसापासून प्रत्येकाला टॅग लावलेला ग्लास द्या. टॅगवर तुमचं इन्स्टाग्रामचं नाव छापा.",
      ),
    },
    {
      title: t("Add Sunday packs in month two", "दुसऱ्या महिन्यात रविवारचा पॅक"),
      body: t(
        "Collect WhatsApp numbers with the loyalty card. Take orders till Saturday evening, so you cook only what is sold.",
        "लॉयल्टी कार्ड देताना व्हॉट्सॲप नंबर घ्या. शनिवारी संध्याकाळपर्यंत ऑर्डर घ्या, म्हणजे विकलं तेवढंच बनवाल.",
      ),
    },
  ],
  licences: [
    t("FSSAI food registration", "FSSAI अन्न नोंदणी"),
    t(
      "Shop registration and the local body's permission for an eating place",
      "दुकान नोंदणी आणि खाद्यपदार्थ विक्रीसाठी महापालिका किंवा नगरपालिकेची परवानगी",
    ),
    t("Udyam (MSME) registration, free of charge", "उद्यम (MSME) नोंदणी, मोफत"),
  ],
  risks: [
    t(
      "At these rates you need about 44 plates a day just to cover costs. A wrong location will not reach that.",
      "या दरांनी फक्त खर्च निघायलाच रोज साधारण ४४ प्लेट्स लागतात. जागा चुकली तर तेवढ्याही विकल्या जात नाहीत.",
    ),
    t(
      "Colleges close for vacations. Choose a spot that has offices nearby too.",
      "सुट्ट्यांमध्ये कॉलेज बंद असतं. जवळ ऑफिसेसही असतील अशी जागा निवडा.",
    ),
    t(
      "The free eighth plate costs you too. Count it in your price from the start.",
      "आठवी फ्री मिसळ तुमच्या खिशातून जाते. किंमत ठरवतानाच तिचा खर्च धरा.",
    ),
  ],
  schemes: ["mudra", "pmegp", "cmegp"],
});
