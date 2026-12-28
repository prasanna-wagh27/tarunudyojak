import { defineIdea, t } from "../define";

export default defineIdea({
  slug: "agri-tourism",
  category: "service",
  title: t("Agri-tourism centre", "कृषी पर्यटन केंद्र"),
  tagline: t(
    "Pithla-bhakri under a tree, a bullock-cart ride and a quiet night. City families will drive hours for it.",
    "झाडाखाली पिठलं-भाकरी, बैलगाडीची फेरी आणि शांत रात्र. यासाठी शहरातली कुटुंबं तासन्‌तास प्रवास करतात.",
  ),
  facts: {
    space: t("1 acre or more", "१ एकर किंवा जास्त"),
    people: t("4–5, mostly family", "४–५, बहुतेक घरचे"),
    firstSale: t("4–6 months", "४–६ महिने"),
  },
  overview: [
    t(
      "You already have what visitors want: a working farm, home food and open sky. The money goes into clean toilets, a shaded place to eat and safe, simple rooms.",
      "पाहुण्यांना जे हवं ते तुमच्याकडे आहेच: चालतं शेत, घरचं जेवण आणि मोकळं आकाश. पैसे लागतात ते स्वच्छ शौचालय, सावलीतली जेवणाची जागा आणि साध्या, सुरक्षित खोल्यांसाठी.",
    ),
    t(
      "Begin with day visits. They need no rooms, fill weekends quickly and show you what guests enjoy before you build anything costly.",
      "एक दिवसाच्या सहलींपासून सुरुवात करा. खोल्या लागत नाहीत, शनिवार-रविवार लवकर भरतात आणि मोठा खर्च करण्याआधी पाहुण्यांना काय आवडतं ते कळतं.",
    ),
  ],
  costs: [
    { item: t("Kitchen and dining shed", "स्वयंपाकघर आणि जेवणाची शेड"), amount: 350000 },
    { item: t("Clean toilets and bathrooms", "स्वच्छ शौचालय आणि स्नानगृह"), amount: 250000 },
    { item: t("Two simple guest rooms", "पाहुण्यांसाठी दोन साध्या खोल्या"), amount: 320000 },
    { item: t("Seating, play area, bullock cart", "बैठक, खेळाची जागा, बैलगाडी"), amount: 110000 },
    { item: t("Water, lights and paths", "पाणी, दिवे आणि पायवाटा"), amount: 120000 },
    { item: t("Registration, signboard, photos", "नोंदणी, फलक आणि फोटो"), amount: 50000 },
  ],
  earnings: {
    period: "month",
    unit: t("guests", "पाहुणे"),
    units: 150,
    maxUnits: 600,
    price: 900,
    unitCost: 450,
    fixedCost: 35000,
    note: t(
      "A mix of day visitors and overnight guests. Expect far fewer in peak summer and heavy rain.",
      "एक दिवसाचे आणि मुक्कामी पाहुणे मिळून. कडक उन्हाळ्यात आणि मुसळधार पावसात संख्या खूप कमी होते.",
    ),
  },
  customers: [
    t("City families on weekends", "शनिवार-रविवारी शहरातली कुटुंबं"),
    t("School and college trips", "शाळा आणि कॉलेजच्या सहली"),
    t("Company outings and small functions", "कंपनीच्या सहली आणि छोटे समारंभ"),
  ],
  steps: [
    {
      title: t("Host two trial weekends", "दोन वीकेंडची चाचणी घ्या"),
      body: t(
        "Invite friends' families from the city. Charge for food only and ask what they missed.",
        "शहरातल्या मित्रांच्या कुटुंबांना बोलवा. फक्त जेवणाचे पैसे घ्या आणि काय कमी वाटलं ते विचारा.",
      ),
    },
    {
      title: t("Build toilets before rooms", "खोल्यांआधी शौचालय बांधा"),
      body: t(
        "Guests forgive a simple bed. They don't forgive a dirty bathroom.",
        "पलंग साधा असला तर पाहुणे चालवून घेतात. अस्वच्छ बाथरूम चालवून घेत नाहीत.",
      ),
    },
    {
      title: t("Register with the Tourism Directorate", "पर्यटन संचालनालयात नोंदणी करा"),
      body: t(
        "The state's agri-tourism policy asks for at least one acre. School trips and dormitories need more land.",
        "राज्याच्या कृषी पर्यटन धोरणानुसार किमान एक एकर शेती लागते. शाळेच्या सहली आणि डॉर्मिटरीसाठी जास्त जमीन लागते.",
      ),
    },
    {
      title: t("Plan the guest's day", "पाहुण्यांचा दिवस आखा"),
      body: t(
        "Farm walk, cooking on a chul, cart ride, evening bhajan or folk music. Print the timetable.",
        "शिवारफेरी, चुलीवरचा स्वयंपाक, बैलगाडी, संध्याकाळी भजन किंवा लोकसंगीत. वेळापत्रक छापून द्या.",
      ),
    },
    {
      title: t("Collect reviews from day one", "पहिल्या दिवसापासून रिव्ह्यू घ्या"),
      body: t(
        "Put the place on Google Maps and ask every happy family for a review and a photo.",
        "गूगल मॅपवर जागा टाका आणि खूश झालेल्या प्रत्येक कुटुंबाकडून रिव्ह्यू आणि फोटो मागा.",
      ),
    },
  ],
  licences: [
    t("Agri-tourism registration, Directorate of Tourism", "कृषी पर्यटन नोंदणी, पर्यटन संचालनालय"),
    t("FSSAI registration for serving food", "जेवण देण्यासाठी FSSAI नोंदणी"),
    t("Gram Panchayat no-objection certificate", "ग्रामपंचायतीचा ना-हरकत दाखला"),
  ],
  risks: [
    t(
      "Wells, animals and farm machines are dangerous for children. Fence them and stay with the group.",
      "विहीर, जनावरं आणि यंत्रं मुलांसाठी धोकादायक असतात. कुंपण घाला आणि गटासोबत रहा.",
    ),
    t(
      "Weekends fill up and weekdays stay empty. Approach schools and companies for weekdays.",
      "शनिवार-रविवार भरतात, इतर दिवस रिकामे राहतात. त्या दिवसांसाठी शाळा आणि कंपन्यांशी बोला.",
    ),
  ],
  schemes: ["mudra", "pmegp", "cmegp"],
  videos: [
    {
      youtubeId: "22DDybAD3AA",
      title: t("Baneshwar agri-tourism centre, Nasrapur", "बनेश्वर कृषी पर्यटन केंद्र, नसरापूर"),
      language: "mr",
    },
    {
      youtubeId: "mWEZ4SyOFEg",
      title: t("Krishidarshan on agri-tourism centres", "कृषीदर्शन: कृषी पर्यटन केंद्र"),
      language: "mr",
    },
  ],
});
