type Status = "active" | "banned" | "pending";

export function label(status: Status): string {
    let result = "";

    switch (status) {
        case "active": {
            result = "Active";
            break;
        }
        case "banned": {
            result = "Banned";
            break;
        }
    }

    return result;
}
