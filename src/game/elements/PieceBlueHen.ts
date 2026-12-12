import { Piece } from "./Piece";
import { Ability } from "./Ability";
import { ActionType, BoardLocation } from "./Utilities";
import { Backpack } from "./Backpack";
import { GameBoard } from "./GameBoard";

export class PieceBlueHen extends Piece {
    private numberOfFlies: number = 0;
    private canFly: boolean = true;
    private readonly Max_NUM_FLIES: number = 2;
    constructor(backpack?: Backpack);

    constructor(
        symbol: string,
        teamColor: string,
        original: boolean,
        backpack?: Backpack,
    );
    constructor(
        symbolOrBackpack: string | Backpack = "B",
        teamColor: string = "Blue",
        original: boolean = true,
        backpack?: Backpack,
    ) {
        const hasBackpack = symbolOrBackpack instanceof Backpack;

        super(
            hasBackpack ? "H" : symbolOrBackpack,
            hasBackpack ? "Blue" : teamColor,
            hasBackpack ? true : original,
            1,
            hasBackpack ? symbolOrBackpack : backpack,
        );

        this.getPermanentAbilities().push(new Ability(ActionType.Attack, true));
    }
    private updateCanFly(): void {
        if (this.numberOfFlies >= this.Max_NUM_FLIES) {
            this.canFly = false;
        } else {
            this.canFly = true;
        }
    }
    private increaseNumFlies(): void {
        this.numberOfFlies++;
        this.updateCanFly();
    }

    spawn(): PieceBlueHen {
        this.numberOfFlies++;
        return new PieceBlueHen(
            this.getSymbol().toLowerCase(),
            this.getTeamColor(),
            false,
            this.getBackpack().clone(),
        );
    }
    updateAction(action: ActionType): void {
        if (this.canFly) {
            this.increaseNumFlies();
        }
        super.updateAction(action);
    }
    speak(): string {
        return "Go UD!";
    }
    validPaths(
        startLocation: BoardLocation,
        endLocation: BoardLocation,
        board: GameBoard,
    ): boolean {
        const rowDifference = endLocation.getRow() - startLocation.getRow();
        const colDifference = endLocation.getCol() - startLocation.getCol();
        const rowDistance = Math.abs(rowDifference);
        const colDistance = Math.abs(colDifference);
        if (Math.max(rowDifference, colDifference) !== 2) {
            return false;
        }
        if (
            rowDistance !== 0 &&
            colDistance !== 0 &&
            rowDistance !== colDistance
        ) {
            return false;
        }
        const rowStep = Math.sign(rowDifference);
        const colSstep = Math.sign(colDifference);
        const middleRow = startLocation.getRow() + rowStep;
        const middleCol = startLocation.getCol() + colSstep;
        return board.getAllSquares()[middleRow][middleCol].isEmpty();
    }
}
