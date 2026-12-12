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

/* Problem 2:

2.1 Define a class named GameF26 that extends Game and 
represents the game we are developing.

This class should have the following members:

- constructor with the same number of parameters as its
   superclass. It should:
   - call the super class constructor
        
2.2 Implement isGameEnded method
    - for our game - the game has ended when one team
        has no pieces left on their team

2.3 Implement getWinner method
    - for our game the winner is the one that still has pieces 
        left on their team AFTER the game has ended.
        You can assume it will only be called if the game is ended.

- You can test your class with GameClasses.test.ts

You should also try creating an instance of your GameF26 class and calling
its toString. Your Pieces should show up in random places on the board and
your Pieces should have a random number of random abilities.
*/
