import { Game } from "../elements/Game";
import { Piece } from "../elements/Piece";
import { PieceTransformer } from "../elements/PieceTransformer";
import { PieceBlueHen } from "../elements/PieceBlueHen";
import { PieceMinion } from "../elements/PieceMinion";
import { PieceEvilMinion } from "../elements/PieceEvilMinion";
import { ActionType, BoardLocation } from "../elements/Utilities";
import { Action } from "./Action";
import { ActionError } from "../../ActionError";

function getRandomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export class ActionTransform extends Action {
    constructor(game: Game, start: BoardLocation, end: BoardLocation) {
        super(game, ActionType.Transform, start, end);
    }

    isValidAction(): boolean {
        if (!super.isValidAction()) {
            return false;
        }

        const board = this.game.getGameBoard();
        const transformer = board.getSquare(this.startLocation).getPiece();
        const target = board.getSquare(this.endLocation).getPiece();

        if (!(transformer instanceof PieceTransformer)) {
            this.game.setMessage("Only a Transformer can perform this action.");
            return false;
        }

        if (!transformer.canTransform()) {
            this.game.setMessage(
                "The Transformer has no transformations remaining.",
            );
            return false;
        }

        if (target === null) {
            this.game.setMessage("There must be a piece to transform.");
            return false;
        }

        if (target === transformer) {
            this.game.setMessage("The Transformer cannot transform itself.");
            return false;
        }

        if (target.getTeamColor() !== transformer.getTeamColor()) {
            this.game.setMessage("You can only transform a friendly piece.");
            return false;
        }

        const rowDistance = Math.abs(
            this.startLocation.getRow() - this.endLocation.getRow(),
        );

        const colDistance = Math.abs(
            this.startLocation.getCol() - this.endLocation.getCol(),
        );

        if (
            rowDistance > transformer.getTransformationRange() ||
            colDistance > transformer.getTransformationRange()
        ) {
            this.game.setMessage("That piece is outside transformation range.");
            return false;
        }

        return true;
    }

    performAction(): boolean {
        if (!this.isValidAction()) {
            throw new ActionError(this.game.getMessage(), this.getActionType());
        }

        const board = this.game.getGameBoard();
        const startSquare = board.getSquare(this.startLocation);
        const endSquare = board.getSquare(this.endLocation);

        const transformer = startSquare.getPiece();
        const oldPiece = endSquare.getPiece();

        if (!(transformer instanceof PieceTransformer) || oldPiece === null) {
            return false;
        }

        const team = this.game.getCurrentTeam();
        const randomType = getRandomInt(0, 2);

        let newPiece: Piece;

        switch (randomType) {
            case 0:
                newPiece = new PieceBlueHen(
                    "H",
                    oldPiece.getTeamColor(),
                    oldPiece.isOriginal(),
                    oldPiece.getBackpack().clone(),
                );
                break;

            case 1:
                newPiece = new PieceMinion(
                    "M",
                    oldPiece.getTeamColor(),
                    oldPiece.isOriginal(),
                    oldPiece.getBackpack().clone(),
                );
                break;

            default:
                newPiece = new PieceEvilMinion(
                    "E",
                    oldPiece.getTeamColor(),
                    oldPiece.isOriginal(),
                    oldPiece.getBackpack().clone(),
                );
                break;
        }

        newPiece.setSoldier(oldPiece.isSoldier());

        team.removePieceFromTeam(oldPiece);
        team.addPieceToTeam(newPiece);
        endSquare.setPiece(newPiece);

        transformer.increaseTransformationCount();
        this.updatePieceAction(transformer);

        this.game.changeTurn();

        return true;
    }
}
