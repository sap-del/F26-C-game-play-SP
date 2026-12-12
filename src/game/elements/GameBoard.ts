import { BoardSquare } from "./BoardSquare";
import { BoardLocation } from "./Utilities";
import { TrapSquare } from "./TrapSquare";

function getRandomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

export class GameBoard {
    private numRows: number;
    private numColumns: number;
    private allSquares: BoardSquare[][];

    constructor(numRows: number, numColumns: number) {
        this.numRows = numRows;
        this.numColumns = numColumns;
        this.allSquares = [];
        this.setUpEmptyBoard();
    }
    getNumRows(): number {
        return this.numRows;
    }
    getNumColumns(): number {
        return this.numColumns;
    }
    getAllSquares(): BoardSquare[][] {
        return this.allSquares;
    }
    getSquare(location: BoardLocation): BoardSquare {
        return this.allSquares[location.getRow()][location.getCol()];
    }
    inBounds(location: BoardLocation): boolean {
        return (
            location.getRow() >= 0 &&
            location.getRow() < this.numRows &&
            location.getCol() >= 0 &&
            location.getCol() < this.numColumns
        );
    }
    private setUpEmptyBoard(): void {
        for (let row = 0; row < this.numRows; row++) {
            const rowSquares: BoardSquare[] = [];
            for (let col = 0; col < this.numColumns; col++) {
                let color: string;
                if ((row + col) % 2 === 0) {
                    color = "black";
                } else {
                    color = "white";
                }
                rowSquares.push(new BoardSquare(color));
            }
            this.allSquares.push(rowSquares);
        }
    }
    isBoardFull(): boolean {
        for (let row = 0; row < this.numRows; row++) {
            for (let col = 0; col < this.numColumns; col++) {
                if (this.allSquares[row][col].isEmpty()) {
                    return false;
                }
            }
        }
        return true;
    }
    findRandomEmptySquare(): BoardSquare {
        if (this.isBoardFull()) {
            throw new Error("The board is full. No empty squares available.");
        }
        let row: number;
        let col: number;
        do {
            row = getRandomInt(0, this.numRows - 1);
            col = getRandomInt(0, this.numColumns - 1);
        } while (!this.allSquares[row][col].isEmpty());
        return this.allSquares[row][col];
    }
    addTrapSquare(): void {
        if (this.isBoardFull()) {
            throw new Error("Cannot place a trap on a full board.");
        }

        let row: number;
        let col: number;

        // Keep searching until an empty square is found.
        do {
            row = getRandomInt(0, this.numRows - 1);
            col = getRandomInt(0, this.numColumns - 1);
        } while (!this.allSquares[row][col].isEmpty());

        const color = this.allSquares[row][col].getSquareColor();

        // Replace the ordinary square with a hidden trap.
        this.allSquares[row][col] = new TrapSquare(color);
    }

    toString(viewingTeamColor?: string): string {
        let boardString: string = "";
        boardString = boardString.concat("Col :" + "       ");
        for (let col = 0; col < this.getNumColumns(); col++) {
            boardString = boardString.concat(col + "        ");
        }
        boardString = boardString.concat("\n");
        for (let row = 0; row < this.getNumRows(); row++) {
            boardString = boardString.concat("Row : " + row + "   ");
            for (let col = 0; col < this.getNumColumns(); col++) {
                boardString =
                    boardString.concat(
                        viewingTeamColor === undefined ?
                            this.getAllSquares()[row][col].toString()
                        :   this.getAllSquares()[row][col].toStringForTeam(
                                viewingTeamColor,
                            ),
                    ) + "  ";
            }
            boardString = boardString.concat("\n");
        }
        return boardString;
    }
}
