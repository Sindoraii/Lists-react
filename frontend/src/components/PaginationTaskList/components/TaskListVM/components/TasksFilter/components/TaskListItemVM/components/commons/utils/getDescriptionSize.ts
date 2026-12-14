const MAX_TEXT_LENGTH = 107;

export const getDescriptionSize = (description:string) => {
    if (description) {
        if (description.length > MAX_TEXT_LENGTH) {
            return description.slice(0, MAX_TEXT_LENGTH) + "..."
        } else {
            return description
        }
    }
    return ""
}
