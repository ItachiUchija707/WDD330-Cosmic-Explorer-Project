import { renderBinnacle } from "./renderUI.mjs";
import { loadheaderfooter, navigation, updateFooter } from "./utils.mjs";

await loadheaderfooter()
updateFooter();
navigation();
renderBinnacle();


