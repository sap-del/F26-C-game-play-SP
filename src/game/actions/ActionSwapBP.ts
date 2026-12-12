import { Game } from "../elements/Game";
import { ActionType, BoardLocation } from "../elements/Utilities";
import { Action } from "./Action";
import { ActionError } from "../../ActionError";
import { Piece } from "../elements/Piece";

export class ActionSwapBP extends Action {
    constructor(game: Game, start: BoardLocation, end: BoardLocation) {
        super(game, ActionType.Swap, start, end);
    }

    performAction(): boolean {
        if (!this.isValidAction()) {
            throw new ActionError(this.game.getMessage(), this.getActionType());
        }
        const board = this.game.getGameBoard();
        const startPiece: Piece | null = board
            .getSquare(this.startLocation)
            .getPiece();
        const endPiece: Piece | null = board
            .getSquare(this.endLocation)
            .getPiece();

        if (startPiece === null || endPiece === null) {
            return false;
        }

        // Perform the backpack swap logic here
        // ...

        return true;
    }
}
