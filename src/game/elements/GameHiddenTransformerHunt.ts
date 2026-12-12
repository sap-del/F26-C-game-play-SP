import { GameF26 } from "./GameF26";
import { Team } from "./Team";
import { PieceTransformer } from "./PieceTransformer";

export class GameHiddenTransformerHunt extends GameF26 {
    constructor(
        numRows: number,
        numColumns: number,
        teamAColor: string,
        teamBColor: string,
        maxAbilities: number,
    ) {
        super(numRows, numColumns, teamAColor, teamBColor, maxAbilities);
    }

    private hasTransformer(team: Team): boolean {
        return team
            .getPieces()
            .some((piece) => piece instanceof PieceTransformer);
    }

    isGameEnded(): boolean {
        return (
            !this.hasTransformer(this.getCurrentTeam()) ||
            !this.hasTransformer(this.getOpponentTeam())
        );
    }

    getWinner(): Team {
        const currentTeam = this.getCurrentTeam();
        const opponentTeam = this.getOpponentTeam();

        const currentHasTransformer = this.hasTransformer(currentTeam);
        const opponentHasTransformer = this.hasTransformer(opponentTeam);

        if (currentHasTransformer && !opponentHasTransformer) {
            return currentTeam;
        }

        if (opponentHasTransformer && !currentHasTransformer) {
            return opponentTeam;
        }

        throw new Error("There is no single winning team.");
    }
}
