import { renderBinnacle } from "./renderUI.mjs";
import { loadheaderfooter, navigation } from "./utils.mjs";

await loadheaderfooter()
navigation();
renderBinnacle();


