

const capitalize = (word: string): string => {
    return word.charAt(0).toUpperCase() + word.slice(1, word.length);
}

const makeTitleCase = (data: string): string => {
    const title = data.trim().toLowerCase().split(" ").map(capitalize).join(" ");
    return title
}

module.exports = {
    makeTitleCase
}