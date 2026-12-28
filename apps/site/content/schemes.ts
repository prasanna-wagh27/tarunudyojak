import { type Scheme, schemeSchema } from "@tarunudyojak/shared";
import { t } from "./define";

export const schemes: Scheme[] = schemeSchema.array().parse([
  {
    key: "mudra",
    name: t("Mudra loan", "मुद्रा कर्ज"),
    summary: t(
      "A business loan without collateral, from any bank. First-time borrowers usually start in the Shishu or Kishore band.",
      "तारणाशिवाय व्यवसाय कर्ज, कोणत्याही बँकेतून. पहिल्यांदा कर्ज घेणारे सहसा शिशू किंवा किशोर गटातून सुरुवात करतात.",
    ),
    limit: t("Loans up to ₹10 lakh", "₹१० लाखांपर्यंत कर्ज"),
    url: "https://www.mudra.org.in/",
  },
  {
    key: "pmegp",
    name: t("PMEGP", "PMEGP"),
    summary: t(
      "Central subsidy on a bank loan for a new unit. The rate is higher for villages, women and reserved categories.",
      "नवीन उद्योगाच्या बँक कर्जावर केंद्र सरकारचं अनुदान. ग्रामीण भाग, महिला आणि राखीव प्रवर्गासाठी दर जास्त.",
    ),
    limit: t("15–35% subsidy", "१५–३५% अनुदान"),
    url: "https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp",
  },
  {
    key: "cmegp",
    name: t("CMEGP Maharashtra", "मुख्यमंत्री रोजगार निर्मिती (CMEGP)"),
    summary: t(
      "The state's own programme for residents of Maharashtra. Apply online; the District Industries Centre handles your file.",
      "महाराष्ट्रातल्या रहिवाशांसाठी राज्याची योजना. अर्ज ऑनलाइन; पुढचं काम जिल्हा उद्योग केंद्र बघतं.",
    ),
    limit: t("15–35% subsidy", "१५–३५% अनुदान"),
    url: "https://maha-cmegp.gov.in/",
  },
  {
    key: "pmfme",
    name: t("PMFME", "PMFME (सूक्ष्म अन्न प्रक्रिया)"),
    summary: t(
      "For small food-processing units such as masala, oil and papad. The last extension we could confirm ran to September 2026, so ask whether applications are open.",
      "मसाला, तेल, पापड अशा छोट्या अन्न प्रक्रिया उद्योगांसाठी. आम्हाला खात्री झालेली शेवटची मुदत सप्टेंबर २०२६ होती. अर्ज सुरू आहेत का ते विचारा.",
    ),
    limit: t("35%, up to ₹10 lakh", "३५%, कमाल ₹१० लाख"),
    url: "https://pmfme.mofpi.gov.in/",
  },
  {
    key: "nlm",
    name: t("National Livestock Mission", "राष्ट्रीय पशुधन अभियान"),
    summary: t(
      "For large goat, sheep and poultry breeding units. A 20-goat start is too small to qualify; look at it when you expand.",
      "मोठ्या शेळी, मेंढी आणि कुक्कुट पैदास प्रकल्पांसाठी. २० शेळ्यांचा प्रकल्प यात बसत नाही; विस्तार करताना विचार करा.",
    ),
    limit: t("50% capital subsidy", "५०% भांडवली अनुदान"),
    url: "https://nlm.udyamimitra.in/",
  },
  {
    key: "smam",
    name: t("SMAM farm machinery", "कृषी यांत्रिकीकरण (SMAM)"),
    summary: t(
      "Help with drones and machines for hiring centres. Agriculture graduates get a higher rate.",
      "भाडेतत्त्वावरील अवजार केंद्रांसाठी ड्रोन आणि यंत्रांवर मदत. कृषी पदवीधरांना दर जास्त.",
    ),
    limit: t("Up to ₹5 lakh for a drone", "ड्रोनसाठी ₹५ लाखांपर्यंत"),
    url: "https://agrimachinery.nic.in/",
  },
]);
