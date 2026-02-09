// Palidroma
// Chiedere all’utente di inserire una parola
// Creare una funzione per capire se la parola inserita è palindroma
const userWordToReverse = prompt('Scrivi una parola');

function checkIfPalindrome(word) {
let reversedWordArr = []

for (let i = word.length - 1; i >= 0; i--) {
    reversedWordArr.push(word[i])
    
}

let reversedWord = reversedWordArr.join('')

if (reversedWord === word) {
    console.log('Palidroma');
    
} else {
    console.log('Non Palindroma');
    
}
}

checkIfPalindrome(userWordToReverse)