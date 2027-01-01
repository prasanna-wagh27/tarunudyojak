import { startCost } from "@tarunudyojak/shared";
import agriTourism from "./ideas/agri-tourism";
import coldPressedOil from "./ideas/cold-pressed-oil";
import dairyBrand from "./ideas/dairy-brand";
import droneSpraying from "./ideas/drone-spraying";
import goatFarming from "./ideas/goat-farming";
import masalaUnit from "./ideas/masala-unit";
import misalBrand from "./ideas/misal-brand";
import oysterMushroom from "./ideas/oyster-mushroom";
import solarService from "./ideas/solar-service";
import tiffinService from "./ideas/tiffin-service";
import vermicompost from "./ideas/vermicompost";

/** Add a new idea file above, then list it here. Pages, downloads and sitemap follow. */
export const ideas = [
  tiffinService,
  vermicompost,
  oysterMushroom,
  dairyBrand,
  misalBrand,
  solarService,
  masalaUnit,
  goatFarming,
  coldPressedOil,
  droneSpraying,
  agriTourism,
].sort((a, b) => startCost(a) - startCost(b));

export { schemes } from "./schemes";
