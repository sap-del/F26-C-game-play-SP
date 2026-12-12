import { Piece } from "./Piece";

export class BoardSquare {
    private piece: Piece | null;
    private color: string;

    constructor(color: string, piece: Piece | null = null) {
        this.color = color;
        this.piece = piece;
    }
    getPiece(): Piece | null {
        return this.piece;
    }
    isEmpty(): boolean {
        return this.piece === null;
    }
    getSquareColor(): string {
        return this.color;
    }
    setPiece(piece: Piece | null): void {
        this.piece = piece;
    }
    removePiece(): Piece | null {
        const removedPiece = this.piece;
        this.piece = null;
        return removedPiece;
    }
    toString(): string {
        if (this.piece === null) {
            return "-------";
        }
        return "-" + this.piece.toString() + "-";
    }
}
