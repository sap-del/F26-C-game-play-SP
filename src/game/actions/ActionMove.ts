import { Action } from "./Action";
import { Game } from "../elements/Game";
import { ActionType, BoardLocation } from "../elements/Utilities";
import { ActionError } from "../../ActionError";

export class ActionMove extends Action {
    constructor(
        game: Game,
        startLocation: BoardLocation,
        endLocation: BoardLocation,
    ) {
        super(game, ActionType.Move, startLocation, endLocation);
    }

    performAction(): boolean {
        if (!this.isValidAction()) {
            throw new ActionError(this.game.getMessage(), this.actionType);
        }
        const board = this.game.getGameBoard();
        const startSquare = board.getSquare(this.startLocation);
        const endSquare = board.getSquare(this.endLocation);
        const piece = startSquare.getPiece();

        if (piece === null) {
            return false;
        }
        if (!piece.validPaths(this.startLocation, this.endLocation, board)) {
            throw new ActionError(
                "The piece cannot move along that path.",
                this.actionType,
            );
        }
        startSquare.setPiece(null);
        endSquare.setPiece(piece);
        if (endSquare.shouldRemovePieceOnLanding()) {
            endSquare.removePiece();

            // Remove the eliminated piece from its team's collection.
            this.game.getCurrentTeam().removePieceFromTeam(piece);

            console.log("Oh no! The piece landed on a hidden trap!");

            this.game.changeTurn();
            return true;
        }

        this.updatePieceAction(piece);
        console.log(piece.speak());
        this.game.changeTurn();
        return true;
    }
}
