import { Game } from "./Game";
import { Team } from "./Team";

export class GameF26 extends Game {
    constructor(
        numRows: number,
        numColumns: number,
        teamAColor: string,
        teamBColor: string,
        maxAbilities: number,
    ) {
        super(numRows, numColumns, teamAColor, teamBColor, maxAbilities);
    }
    isGameEnded(): boolean {
        return (
            this.getCurrentTeam().getPieces().length === 0 ||
            this.getOpponentTeam().getPieces().length === 0
        );
    }
    getWinner(): Team {
        if (this.getCurrentTeam().getPieces().length > 0) {
            return this.getCurrentTeam();
        } else {
            return this.getOpponentTeam();
        }
    }
}
