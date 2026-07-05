import { BaseActorData } from "./module/data/actor-data.js";
import { MyActorSheet } from "./module/sheets/actor-sheet.js";

Hooks.once("init", () => {

  console.log("Those Who Wander initializing");

  CONFIG.Actor.dataModels = {
    character: BaseActorData
  };

  Actors.unregisterSheet("core", ActorSheet);

  Actors.registerSheet("those_who_wander", MyActorSheet, {
    types: ["character"],
    makeDefault: true
  });

});