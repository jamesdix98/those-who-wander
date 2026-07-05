const fields = foundry.data.fields;

export class BaseActorData extends foundry.abstract.TypeDataModel {
    static defineSchema() {
        return {
            strength: new fields.NumberField({ initial: 0 }),
            agility: new fields.NumberField({ initial: 0 }),
            health: new fields.NumberField({ initial: 0 }),
            intelligence: new fields.NumberField({ initial: 0 }),
            wisdom: new fields.NumberField({ initial: 0 }),
            presence: new fields.NumberField({ initial: 0 }),
        };
    }
}