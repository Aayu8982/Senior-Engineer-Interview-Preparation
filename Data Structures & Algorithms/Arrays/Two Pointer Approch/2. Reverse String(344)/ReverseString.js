function reverseString(str) {
    if (typeof str !== "string") return "";

    const chars = str.split(""); // convert to array
    let start = 0;
    let end = chars.length - 1;

    while (start < end) {
        [chars[start], chars[end]] = [chars[end], chars[start]];
        start++;
        end--;
    }

    return chars.join("");
}

console.log(reverseString("abbscsfsas"));