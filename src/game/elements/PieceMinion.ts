import { Piece } from "./Piece";
import { ActionType } from "./Utilities";
import { Backpack } from "./Backpack";
import { Ability } from "./Ability";

export class PieceMinion extends Piece {
    private numberOfRecruits: number = 0;
    private readonly MAX_RECRUITS: number = 3;

    constructor(
        symbol: string,
        teamColor: string,
        original: boolean = true,
        backpack: Backpack = new Backpack(),
    ) {
        super(symbol, teamColor, original, 0, backpack);
        this.getPermanentAbilities().push(
            new Ability(ActionType.Recruit, true),
        );
    }
    protected increaseNumRecruits(): void {
        this.numberOfRecruits++;
        this.updateSpawn();
    }
    protected updateSpawn(): void {
        if (this.numberOfRecruits >= this.MAX_RECRUITS) {
            this.getBackpack().setAbilityExpiration(
                ActionType.Spawn,
                true,
                true,
            );
        }
    }
    speak(): string {
        return "Bello!";
    }
    spawn(): PieceMinion {
        this.numberOfSpawns++;
        return new PieceMinion(
            this.getSymbol().toLowerCase(),
            this.teamColor,
            false,
            this.getBackpack().clone(),
        );
    }
    updateAction(action: ActionType): void {
        if (action === ActionType.Recruit) {
            this.increaseNumRecruits();
        } else {
            super.updateAction(action);
        }
    }
}
