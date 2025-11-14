const friend = "BRUTUS";
const shiftValue = 3;
const alphabet = "abcdefghijklmnopqrstuvwxyz";
function encryptLetter(letter,shiftValue) {
    let index = alphabet.indexOf(letter.toLowerCase());
    index = (index + shiftValue) % alphabet.length;
    return(alphabet[index]);
}
function encryptMessage(word,shiftValue) {
    let encryptedMessage="";
    for (letter of word) {
        encryptedMessage += encryptLetter(letter, shiftValue);
    }
    return(encryptedMessage);
}
function decryptLetter(encryptedLetter, shiftValue) {
    let index = alphabet.indexOf(encryptedLetter.toLowerCase());
    index = index - shiftValue;
    return(alphabet[index]);
}
function decryptMessage(encryptedMessage, shiftValue) {
    let decryptedMessage = ""
    for (encryptedLetter of encryptedMessage) {
        decryptedMessage += decryptLetter(encryptedLetter, shiftValue);
    }
    return(decryptedMessage);
}
// No, because the function does not account for uppercase letters and will simply return
// the original word in lowercase since the functions are inverses of each other.
// Additional code could be used to account for and re-add proper letter casing.