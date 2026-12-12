import { BoardSquare } from "./BoardSquare";

export class TrapSquare extends BoardSquare {
    shouldRemovePieceOnLanding(): boolean {
        return true;
    }
}
