export class MyActorSheet extends ActorSheet {

  get template() {
    return "systems/those_who_wander/templates/actor-sheet.html";
  }

  getData() {
    return {
      actor: this.actor,
      data: this.actor.system
    };
  }

}