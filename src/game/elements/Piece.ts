import { Ability } from "./Ability";
import { ActionType } from "./Utilities";
import { Backpack } from "./Backpack";

export abstract class Piece {
    private backpack: Backpack;
    private permanentAbilities: Ability[];
    protected sybol: string;
    protected teamColor: string;
    protected original: boolean;
    protected numberOfSpawns: number;
    private soldier: boolean;
    private shielded: boolean = false;

    constructor(
        symbol: string,
        teamColor: string,
        original: boolean,
        numberOfSpawns: number,
        backpack: Backpack = new Backpack(),
    ) {
        this.backpack = backpack;
        this.permanentAbilities = [new Ability(ActionType.Move, true)];
        this.sybol = symbol;
        this.teamColor = teamColor;
        this.original = original;
        this.numberOfSpawns = numberOfSpawns;
        this.soldier = false;
    }
    isSoldier(): boolean {
        return this.soldier;
    }
    setSoldier(soldier: boolean): void {
        this.soldier = soldier;
    }
    getBackpack(): Backpack {
        return this.backpack;
    }
    getPermanentAbilities(): Ability[] {
        return this.permanentAbilities;
    }
    getSymbol(): string {
        return this.sybol;
    }
    getTeamColor(): string {
        return this.teamColor;
    }
    setTeamColor(teamColor: string): void {
        this.teamColor = teamColor;
    }
    getNumberOfSpawns(): number {
        return this.numberOfSpawns;
    }
    setBackpack(backpack: Backpack): void {
        this.backpack = backpack;
    }
    swapBackpack(other: Piece): void {
        const tempBackpack = this.backpack;
        this.backpack = other.getBackpack();
        other.setBackpack(tempBackpack);
    }
    allowableAction(action: ActionType): boolean {
        for (const ability of this.permanentAbilities) {
            if (ability.getDescription() === action) {
                return true;
            }
        }

        return this.backpack.isAvailable(action);
    }
    isOriginal(): boolean {
        return this.original;
    }
    isShielded(): boolean {
        return this.shielded;
    }
    setShielded(shielded: boolean): void {
        this.shielded = shielded;
    }

    updateAction(action: ActionType): void {
        this.backpack.setAbilityExpiration(action, true, false);
    }
    abstract speak(): string;
    abstract spawn(): Piece;
    toString(): string {
        if (this.soldier) {
            return this.teamColor + "s " + this.sybol;
        }
        return this.teamColor + " " + this.sybol;
    }
}
