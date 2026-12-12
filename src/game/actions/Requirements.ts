import { ActionType } from "../elements/Utilities";

export class Requirements {
    private actionType: ActionType;
    private endLocationRequired: boolean;
    private emptyEndRequired: boolean;
    private opponentTeamRequired: boolean;

    constructor(actionType: ActionType) {
        this.actionType = actionType;
        this.endLocationRequired = false;
        this.emptyEndRequired = false;
        this.opponentTeamRequired = false;

        switch (actionType) {
            case ActionType.Attack:
                this.endLocationRequired = true;
                this.emptyEndRequired = false;
                this.opponentTeamRequired = true;
                break;
            case ActionType.Convert:
                this.endLocationRequired = true;
                this.emptyEndRequired = false;
                this.opponentTeamRequired = true;
                break;
            case ActionType.Move:
                this.endLocationRequired = true;
                this.emptyEndRequired = true;
                this.opponentTeamRequired = false;
                break;
            case ActionType.Recruit:
                this.endLocationRequired = true;
                this.emptyEndRequired = false;
                this.opponentTeamRequired = true;
                break;
            case ActionType.Renew:
                this.endLocationRequired = true;
                this.emptyEndRequired = false;
                this.opponentTeamRequired = false;
                break;
            case ActionType.Spawn:
                this.endLocationRequired = false;
                this.emptyEndRequired = false;
                this.opponentTeamRequired = false;
                break;
            case ActionType.SwapBP:
                this.endLocationRequired = false;
                this.emptyEndRequired = false;
                this.opponentTeamRequired = false;
                break;
            case ActionType.Swap:
                this.endLocationRequired = true;
                this.emptyEndRequired = false;
                this.opponentTeamRequired = true;
                break;
            case ActionType.Cancel:
                this.endLocationRequired = false;
                this.emptyEndRequired = false;
                this.opponentTeamRequired = false;
                break;
            case ActionType.Transform:
                this.endLocationRequired = true;
                this.emptyEndRequired = false;
                this.opponentTeamRequired = false;
                break;
            case ActionType.Shield:
                this.endLocationRequired = false;
                this.emptyEndRequired = false;
                this.opponentTeamRequired = false;
                break;
            default:
                throw new Error(`Invalid action type: ${actionType}`);
        }
    }

    public needsEndLocation(): boolean {
        return this.endLocationRequired;
    }

    public needsEmptyEnd(): boolean {
        return this.emptyEndRequired;
    }

    public needsOppTeamOnEnd(): boolean {
        return this.opponentTeamRequired;
    }
}
