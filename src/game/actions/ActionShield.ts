import { Game } from "../elements/Game";
import { ActionType, BoardLocation } from "../elements/Utilities";
import { Action } from "./Action";
import { ActionError } from "../../ActionError";
import { Piece } from "../elements/Piece";

export class ActionShield extends Action {
    constructor(game: Game, start: BoardLocation) {
        super(game, ActionType.Shield, start, start);
    }

    isValidAction(): boolean {
        if (!super.isValidAction()) {
            return false;
        }

        const piece = this.game
            .getGameBoard()
            .getSquare(this.startLocation)
            .getPiece();
        if (piece === null) {
            return false;
        }

        if (piece.isShielded()) {
            this.game.setMessage("This piece already has a active shield.");
            return false;
        }

        return true;
    }
    performAction(): boolean {
        if (!this.isValidAction()) {
            throw new ActionError(this.game.getMessage(), this.getActionType());
        }
        const piece: Piece | null = this.game
            .getGameBoard()
            .getSquare(this.startLocation)
            .getPiece();

        if (piece === null) {
            return false;
        }

        piece.setShielded(true);
        this.updatePieceAction(piece);
        this.game.changeTurn();

        return true;
    }
}
