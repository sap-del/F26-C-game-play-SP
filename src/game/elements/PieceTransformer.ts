import { Piece } from "./Piece";
import { Ability } from "./Ability";
import { ActionType, BoardLocation } from "./Utilities";
import { Backpack } from "./Backpack";
import type { GameBoard } from "./GameBoard";

export class PieceTransformer extends Piece {
    private transformationCount: number = 0;
    private readonly transformationRange: number = 2;
    private readonly MAX_TRANSFORMATIONS: number = 3;

    constructor(
        symbol: string,
        teamColor: string,
        original: boolean = true,
        backpack: Backpack = new Backpack(),
    ) {
        super(symbol, teamColor, original, 0, backpack);
        this.getPermanentAbilities().push(
            new Ability(ActionType.Transform, true),
        );
    }
    getTransformationCount(): number {
        return this.transformationCount;
    }
    getTransformationRange(): number {
        return this.transformationRange;
    }

    canTransform(): boolean {
        return this.transformationCount < this.MAX_TRANSFORMATIONS;
    }

    increaseTransformationCount(): void {
        this.transformationCount++;
    }

    speak(): string {
        return "Transform!";
    }
    spawn(): PieceTransformer {
        return new PieceTransformer(
            this.getSymbol().toLowerCase(),
            this.getTeamColor(),
            false,
            this.getBackpack().clone(),
        );
    }
    validPaths(
        startLocation: BoardLocation,
        endLocation: BoardLocation,
        board: GameBoard,
    ): boolean {
        const rowDifference = endLocation.getRow() - startLocation.getRow();

        const colDifference = endLocation.getCol() - startLocation.getCol();

        return (
            rowDifference <= 1 &&
            colDifference <= 1 &&
            (rowDifference !== 0 || colDifference !== 0)
        );
    }
}
