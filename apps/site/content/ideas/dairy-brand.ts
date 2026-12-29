import { defineIdea, t } from "../define";

export default defineIdea({
  slug: "dairy-brand",
  category: "food",
  title: t("Farm-fresh dairy brand", "'ताजं' डेअरी ब्रँड"),
  tagline: t(
    "Don't sell loose milk in plastic bags. Sell three housing societies proof that it came straight from the farm.",
    "प्लास्टिकच्या पिशवीतून सुटं दूध नाही. थेट शेतातून आल्याचा पुरावा तीन सोसायट्यांना विका.",
  ),
  facts: {
    space: t("Room for a small chiller", "छोट्या चिलरपुरती जागा"),
    people: t("2–3 people", "२–३ माणसं"),
    firstSale: t("3–4 weeks", "३–४ आठवडे"),
  },
  overview: [
    t(
      "Anyone can sell milk. What families can't easily buy is certainty about where it came from and when it was milked. Print that on every bottle and you are no longer selling milk by the litre. You are selling trust.",
      "दूध कुणीही विकतं. पण ते कुठून आलं आणि कधी काढलं, याची खात्री सहज मिळत नाही. तीच प्रत्येक बाटलीवर छापा. मग तुम्ही फक्त दूध विकत नाही, विश्वास विकता.",
    ),
    t(
      "You don't need a crowd. You need 100 families in three societies who come back every single day. Milk gets you to their door each morning; curd, paneer and ghee bring the margin.",
      "मोठी गर्दी लागत नाही. तीन सोसायट्यांमधली, रोज परत येणारी १०० कुटुंबं लागतात. दूध तुम्हाला रोज सकाळी दारापर्यंत नेतं; मार्जिन दही, पनीर आणि तूप देतात.",
    ),
  ],
  plan: [
    {
      title: t("The name: ताजं", "नाव: ताजं"),
      body: t(
        "It means fresh. Short, and trusted at once. In the logo, the dot above ज is a drop of milk.",
        "छोटं आणि लगेच विश्वास बसणारं. लोगोमध्ये 'ज' वरचा अनुस्वार म्हणजे दुधाचा एक थेंब.",
      ),
    },
    {
      title: t("The place: no shop", "जागा: दुकान नाही"),
      body: t(
        "Skip the costly main-road shop. A small chiller and clean crates are enough. Milk is packed and at the door before 7 am.",
        "मेन रोडचं महागडं दुकान नको. एक छोटा चिलर आणि स्वच्छ क्रेट्स पुरेसे. दूध पॅक होऊन सकाळी सातच्या आत दारावर.",
      ),
    },
    {
      title: t("The products: beyond milk", "प्रॉडक्ट: दुधाच्या पुढे"),
      body: t(
        "Milk alone has a thin margin. Put the weight on thick matka curd, soft paneer and ghee.",
        "फक्त दुधात मार्जिन कमी. म्हणून भर घट्ट मटका दही, मऊ पनीर आणि तुपावर.",
      ),
    },
    {
      title: t("The twist: proof on the cap", "ट्विस्ट: झाकणावर पुरावा"),
      body: t(
        "Every cap carries the milking time and the village name. The first order comes with a free milk test strip.",
        "प्रत्येक झाकणावर दूध काढल्याची वेळ आणि गावाचं नाव. पहिल्या ऑर्डरसोबत दूध तपासायची टेस्ट स्ट्रीप फ्री.",
      ),
    },
    {
      title: t("The marketing: society groups", "मार्केटिंग: सोसायटी ग्रुप"),
      body: t(
        "People test the milk at home, take a photo and post it on the society group. That advertising costs you nothing.",
        "घरातले लोक स्वतः दूध तपासतील, फोटो काढतील आणि सोसायटी ग्रुपवर टाकतील. मार्केटिंग फ्रीमध्ये.",
      ),
    },
    {
      title: t("The repeat: a monthly pass", "रिपीट: मंथली पास"),
      body: t(
        "Families prepay for the month. Every Sunday, offer paneer or shrikhand as an add-on.",
        "कुटुंबं महिन्याचे पैसे आधी देतात. दर रविवारी पनीर किंवा श्रीखंडाचा ॲड-ऑन.",
      ),
    },
  ],
  costs: [
    { item: t("Small milk chiller", "छोटा मिल्क चिलर"), amount: 50000 },
    { item: t("Glass bottles, caps and crates", "काचेच्या बाटल्या, झाकणं आणि क्रेट्स"), amount: 35000 },
    { item: t("Printer for milking time and village", "वेळ आणि गाव छापायचा प्रिंटर"), amount: 25000 },
    { item: t("Vessels for curd, paneer and ghee", "दही, पनीर आणि तुपाची भांडी"), amount: 25000 },
    { item: t("Milk for the first 10 days", "पहिल्या १० दिवसांचं दूध"), amount: 25000 },
    {
      item: t("Logo, labels, test strips and registration", "लोगो, लेबल, टेस्ट स्ट्रीप आणि नोंदणी"),
      amount: 15000,
    },
  ],
  earnings: {
    period: "month",
    unit: t("regular families", "नेहमीची कुटुंबं"),
    units: 100,
    maxUnits: 300,
    price: 2500,
    unitCost: 1600,
    fixedCost: 50000,
    note: t(
      "₹2,500 is one family's average monthly bill for milk, curd, paneer and ghee. Unit cost is buying the milk and packing. Fixed cost is rent, electricity and delivery staff.",
      "₹२,५०० म्हणजे दूध, दही, पनीर आणि तूप मिळून एका घरचं महिन्याचं सरासरी बिल. एकामागे खर्च म्हणजे दूध खरेदी आणि पॅकिंग. ठरलेला खर्च म्हणजे भाडं, लाईट बिल आणि डिलिव्हरी स्टाफचा पगार.",
    ),
  },
  customers: [
    t("Families with small children in housing societies", "सोसायटीतली लहान मुलं असलेली कुटुंबं"),
    t("Homes that already pay more for good milk", "चांगल्या दुधासाठी जास्त पैसे देणारी घरं"),
    t("Homes that buy curd, paneer and ghee every week", "दर आठवड्याला दही, पनीर, तूप घेणारी घरं"),
  ],
  steps: [
    {
      title: t("Choose three societies", "तीन सोसायट्या निवडा"),
      body: t(
        "Pick three that sit close together, so one round finishes before 7 am.",
        "एकमेकांजवळच्या निवडा, म्हणजे एकाच फेरीत सातच्या आत डिलिव्हरी संपेल.",
      ),
    },
    {
      title: t("Tie up with two or three farmers", "दोन-तीन शेतकऱ्यांशी बोला"),
      body: t(
        "Agree on the quantity, price and milking time. Their village is the name that goes on your cap.",
        "किती दूध, काय दर आणि किती वाजता, हे ठरवा. त्यांच्याच गावाचं नाव तुमच्या झाकणावर येणार आहे.",
      ),
    },
    {
      title: t("Begin with 20 families", "२० कुटुंबांपासून सुरुवात करा"),
      body: t(
        "Run one week with bottles, printed caps and free test strips. Fix delivery problems while you are small.",
        "एक आठवडा बाटल्या, छापलेली झाकणं आणि फ्री टेस्ट स्ट्रीपसह चालवा. डिलिव्हरीतल्या चुका इथेच सुधारा.",
      ),
    },
    {
      title: t("Sell the monthly pass", "मंथली पास विका"),
      body: t(
        "After the first week, offer a prepaid pass. You know tomorrow's quantity today and nothing is wasted.",
        "पहिल्या आठवड्यानंतर प्रीपेड पास द्या. उद्या किती दूध लागणार हे आजच कळतं आणि काही वाया जात नाही.",
      ),
    },
    {
      title: t("Add curd, paneer and ghee", "दही, पनीर आणि तूप वाढवा"),
      body: t(
        "Take Sunday orders by Saturday evening. Make only what is already ordered.",
        "रविवारची ऑर्डर शनिवारी संध्याकाळपर्यंत घ्या. जेवढी ऑर्डर, तेवढंच बनवा.",
      ),
    },
    {
      title: t("Stop at 100, then repeat", "१०० वर थांबा, मग पुढे जा"),
      body: t(
        "Keep 100 families happy for three months before you open the next three societies.",
        "तीन महिने १०० कुटुंबं खूश ठेवा. मगच पुढच्या तीन सोसायट्या घ्या.",
      ),
    },
  ],
  licences: [
    t("FSSAI food registration", "FSSAI अन्न नोंदणी"),
    t("Trademark search before you print the brand name", "ब्रँडचं नाव छापण्याआधी ट्रेडमार्क तपासणी"),
  ],
  risks: [
    t(
      "One spoiled batch breaks the trust. Chill the milk at once and never print a false time.",
      "एकदा दूध नासलं की विश्वास तुटतो. दूध लगेच थंड करा आणि झाकणावर कधीही खोटी वेळ छापू नका.",
    ),
    t(
      "Glass bottles don't always come back. Take a small deposit with the first order.",
      "काचेच्या बाटल्या नेहमी परत येत नाहीत. पहिल्या ऑर्डरला थोडं डिपॉझिट घ्या.",
    ),
    t(
      "Late delivery loses families faster than price does. Keep a backup rider.",
      "दरापेक्षा उशिरा डिलिव्हरीमुळे ग्राहक लवकर जातात. एक पर्यायी डिलिव्हरी बॉय ठेवा.",
    ),
  ],
  schemes: ["mudra", "pmegp", "cmegp", "pmfme"],
});
