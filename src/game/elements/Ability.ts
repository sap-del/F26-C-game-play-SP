import { ActionType } from "./Utilities";

export class Ability {
    constructor(
        private description: ActionType,
        private permanent: boolean,
        private expired: boolean = false,
    ) {}
    getDescription(): ActionType {
        return this.description;
    }
    isExpired(): boolean {
        return this.expired;
    }
    isPermanent(): boolean {
        return this.permanent;
    }
    setExpired(expired: boolean): void {
        this.expired = expired;
    }
    clone(): Ability {
        return new Ability(this.description, this.permanent, this.expired);
    }
    equals(other: Ability): boolean {
        return this.description === other.getDescription();
    }
    toString(): string {
        return `${this.description}:${this.expired ? "expired" : "available"}`;
    }
}
