import { Game } from "../elements/Game";
import { Piece } from "../elements/Piece";

import { Requirements } from "./Requirements";
import { ActionType, BoardLocation } from "../elements/Utilities";

export abstract class Action {
    protected game: Game;
    protected actionType: ActionType;
    protected startLocation: BoardLocation;
    protected endLocation: BoardLocation;
    protected requirements: Requirements;

    constructor(
        game: Game,
        actionType: ActionType,
        startLocation: BoardLocation,
        endLocation: BoardLocation,
    ) {
        this.game = game;
        this.actionType = actionType;
        this.startLocation = startLocation;
        this.endLocation = endLocation;
        this.requirements = new Requirements(actionType);
    }

    getActionType(): ActionType {
        return this.actionType;
    }

    getRequirements(): Requirements {
        return this.requirements;
    }

    abstract performAction(): boolean;

    updatePieceAction(piece: Piece): void {
        piece.updateAction(this.actionType);
    }

    private checkStartLocation(): boolean {
        const board = this.game.getGameBoard();
        if (!board.inBounds(this.startLocation)) {
            this.game.setMessage("Start location is out of bounds.");
            return false;
        }
        const startSquare = board.getSquare(this.startLocation);
        const piece = startSquare.getPiece();

        if (piece === null) {
            this.game.setMessage(
                "Start location must have a piece for this action.",
            );
            return false;
        }
        if (
            piece.getTeamColor() !== this.game.getCurrentTeam().getTeamColor()
        ) {
            this.game.setMessage(
                "Piece at the start location does not belong to the current team.",
            );
            return false;
        }
        if (!piece.allowableAction(this.actionType)) {
            this.game.setMessage(
                "Piece at the start location cannot perform this action.",
            );
            return false;
        }
        return true;
    }

    private checkEndLocation(): boolean {
        const board = this.game.getGameBoard();

        if (!board.inBounds(this.endLocation)) {
            this.game.setMessage("End location is out of bounds.");
            return false;
        }

        const endSquare = board.getSquare(this.endLocation);
        const piece = endSquare.getPiece();
        if (this.requirements.needsEmptyEnd()) {
            if (piece !== null) {
                this.game.setMessage(
                    "End location must be empty for this action.",
                );
                return false;
            }
        } else {
            if (piece === null) {
                this.game.setMessage(
                    "End location must have a piece for this action.",
                );
                return false;
            }
            const isOpponentPiece =
                piece.getTeamColor() !==
                this.game.getCurrentTeam().getTeamColor();
            if (this.requirements.needsOppTeamOnEnd() && !isOpponentPiece) {
                this.game.setMessage(
                    "End location must have an opponent's piece for this action.",
                );
                return false;
            }
            if (this.actionType === ActionType.Renew && isOpponentPiece) {
                this.game.setMessage(
                    "you can only renew a piece on your own team.",
                );
                return false;
            }
        }
        return true;
    }

    isValidAction(): boolean {
        if (!this.checkStartLocation()) {
            return false;
        }
        if (this.requirements.needsEndLocation() && !this.checkEndLocation()) {
            return false;
        }
        return true;
    }
}
