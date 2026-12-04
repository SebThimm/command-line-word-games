// scripts/pigLatin.js — yours to write.

// The markers below name requirements from README.md, so the brief, your issues, the agent and this file all use the same words. Nothing reads them.

// FR006 — English to Pig Latin translator.

// Read a phrase from process.argv and translate it word by word:
//   - starts with a consonant then a vowel: move the first letter to the end, add "ay"
//   - starts with two consonants: move both to the end, add "ay"
//   - starts with a vowel: add "way" to the end
// Print the translated phrase.

// node scripts/pigLatin.js "Pig Latin is hard to speak"
// # Igpay Atinlay isway ardhay otay eakspay

// FR009 — Reject a missing phrase.
// If no phrase is given, print a usage message instead of letting the program
// crash.

// FR012 — Pass non-letter characters through unchanged.
// Punctuation and numbers in the input should appear in the output exactly as
// given, not translated or dropped.


const inputArray = process.argv.slice(2);

if (inputArray.length === 0) {
    console.log('Usage: node scripts/pigLatin.js "<phrase to translate>"');
    console.log('Example: node scripts/pigLatin.js "Pig Latin is hard to speak"');
    process.exit(1);
};

const inputString = inputArray.join(' ')
const words = inputString.split(' ');
const vowels = ['a', 'e', 'i', 'o', 'u'];
const wordsTranslated = [];

for (const word of words) {
    const startsWithAnyCapital = /^\p{Lu}/u.test(word);
    const firstLetter = word[0]?.toLowerCase();
    const secondLetter = word[1]?.toLowerCase();
    let translatedWord = '';
    if (vowels.includes(firstLetter)) {
        translatedWord = word+'way';
        if (startsWithAnyCapital) {            
            translatedWord = translatedWord.toLowerCase();
            translatedWord = translatedWord.charAt(0).toUpperCase()+translatedWord.slice(1);
        };
        wordsTranslated.push(translatedWord);
    } else if (vowels.includes(secondLetter)) {
        translatedWord = word.slice(1)+word[0]+'ay';
        if (startsWithAnyCapital) {
            translatedWord = translatedWord.toLowerCase();
            translatedWord = translatedWord.charAt(0).toUpperCase()+translatedWord.slice(1);
        };
        wordsTranslated.push(translatedWord);
    } else {
        translatedWord = word.slice(2)+word[0]+word[1]+'ay';
        if (startsWithAnyCapital) {
            translatedWord = translatedWord.toLowerCase();
            translatedWord = translatedWord.charAt(0).toUpperCase()+translatedWord.slice(1);
        };
        wordsTranslated.push(translatedWord);
    }
} 

console.log(wordsTranslated.join(' '));