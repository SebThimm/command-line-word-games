// scripts/caesarCipher.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// FR007 — Caesar Cipher.
// Read a phrase and a shift number from process.argv. Shift every letter by
// that amount, case-insensitively; a positive shift moves right through the
// alphabet, a negative one moves left. Print the encrypted phrase.
//
// node scripts/caesarCipher.js "hello world" 3
// # khoor zruog

// FR010 — Reject a missing or non-numeric shift.
// If the shift isn't given, or isn't a number, print a usage message instead
// of letting the program crash or silently treat it as zero.

// FR011 — Pass non-letter characters through unchanged.
// Spaces, punctuation and numbers in the input should appear in the output
// exactly as given, never shifted.

const inputArray = process.argv.slice(2);
const inputShift = inputArray.slice(-1);
const inputPhrase = inputArray.slice(0, -1);

// console.log(String(inputShift[0]*1));

if (inputArray.length < 2) {
    console.error('Error: Not enough arguments provided!')
    console.log('Usage: node scripts/caesarCipher.js "<phrase to encrypt>" "<shift value as whole number>"');
    console.log('Example: node scripts/caesarCipher.js "Hello World!" 3');
    process.exit(1);
} else if (Number.isInteger(inputShift * 1) === false || String(inputShift[0]*1) !== inputShift[0]) {
    console.error('Error: Shift value must be a whole number (e.g. 3 or -5)!')
    console.log('Usage: node scripts/caesarCipher.js "<phrase to encrypt>" "<shift value as whole number>"');
    console.log('Example: node scripts/caesarCipher.js "Hello World!" 3');
    process.exit(1);
}

// console.log(inputArray);
// console.log(inputShift);
// console.log(inputPhrase);

const phrase = inputPhrase.join(' ');
// console.log(phrase);
const shift = inputShift * 1;
// console.log(shift);

const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
// console.log(alphabet);

const phraseArray = phrase.split('');
// console.log(phraseArray);

const newPhraseArray = [];

for (const character of phraseArray) {
    const isCapitalLetter = /\p{Lu}/u.test(character);
    // console.log(character);
    // console.log(isCapitalLetter);
    let position = alphabet.indexOf(character.toLowerCase());
    // console.log(position);
    if (position === -1) {
        newPhraseArray.push(character);
        continue;
    } else if (position + shift % 26 > 25) {
        // console.log('position:', position);
        // console.log('shift:', shift);
        // console.log('shift % 26:', shift % 26);
        // console.log('position + shift % 26:', position + shift % 26);
        position = position - 26;
        // console.log('updated position:', position);
    } else if (position + shift % 26 < 0){
        // console.log('position:', position);
        // console.log('shift:', shift);
        // console.log('shift % 26:', shift % 26);
        // console.log('position + shift % 26:', position + shift % 26);
        position = position + 26;
        // console.log('updated position:', position);
    }
    if (isCapitalLetter) {
        // console.log('isCapitalLetter: true AND Letter:', alphabet[position + shift % 26].toUpperCase())
        newPhraseArray.push(alphabet[position + shift % 26].toUpperCase());
    } else {
        // console.log('isCapitalLetter: false AND Letter:', alphabet[position + shift % 26])
        newPhraseArray.push(alphabet[position + shift % 26]);
    }
}

console.log(newPhraseArray.join(''));