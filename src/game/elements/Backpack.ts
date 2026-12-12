import { Ability } from "./Ability";
import { ActionType } from "./Utilities";

export class Backpack {
    private abilities: Ability[];

    constructor(abilities: Ability[] = []) {
        this.abilities = abilities;
    }
    getAbilities(): Ability[] {
        return this.abilities;
    }
    setAbilities(abilities: Ability[]): void {
        this.abilities = abilities;
    }
    isAvailable(description: ActionType): boolean {
        for (const ability of this.abilities) {
            if (
                ability.getDescription() === description &&
                !ability.isExpired()
            ) {
                return true;
            }
        }
        return false;
    }
    setAbilityExpiration(
        description: ActionType,
        expired: boolean,
        changeAll: boolean,
    ): void {
        for (const ability of this.abilities) {
            if (
                ability.getDescription() === description &&
                ability.isExpired() !== expired
            ) {
                ability.setExpired(expired);

                if (!changeAll) {
                    return;
                }
            }
        }
    }

    setAllExpirations(expired: boolean): void {
        for (const ability of this.abilities) {
            ability.setExpired(expired);
        }
    }
    emptyBackpack(): void {
        this.abilities = [];
    }
    clone(): Backpack {
        const clonedBackpack = new Backpack();

        clonedBackpack.setAbilities(
            this.abilities.map((ability) => ability.clone()),
        );
        return clonedBackpack;
    }
    toString(): string {
        return `[ ${this.abilities.map((ability) => ability.toString()).join(" ")} ]`;
    }
}
