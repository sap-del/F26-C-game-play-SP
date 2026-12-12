import { Game } from "../elements/Game";
import { ActionType, BoardLocation } from "../elements/Utilities";

import { Action } from "./Action";
import { ActionError } from "../../ActionError";
import { Piece } from "../elements/Piece";

export class ActionAttack extends Action {
    constructor(game: Game, start: BoardLocation, end: BoardLocation) {
        super(game, ActionType.Attack, start, end);
    }

    performAction(): boolean {
        if (!this.isValidAction()) {
            throw new ActionError(this.game.getMessage(), this.getActionType());
        }
        const board = this.game.getGameBoard();
        const startSquare = board.getSquare(this.startLocation);
        const endSquare = board.getSquare(this.endLocation);
        const startPiece: Piece | null = startSquare.getPiece();
        if (startPiece === null) {
            return false;
        }
        const capturedPiece: Piece | null = endSquare.getPiece();
        if (capturedPiece === null) {
            return false;
        }
        if (capturedPiece.isShielded()) {
            capturedPiece.setShielded(false);
            this.updatePieceAction(startPiece);
            this.game.changeTurn();
            return true;
        }
        this.game.getOpponentTeam().removePieceFromTeam(capturedPiece);
        startSquare.removePiece();
        endSquare.setPiece(startPiece);
        this.updatePieceAction(startPiece);
        console.log(startPiece.speak());
        this.game.changeTurn();
        return true;
    }
}
