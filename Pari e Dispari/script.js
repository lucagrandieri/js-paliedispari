// L’utente sceglie pari o dispari e inserisce un numero da 1 a 5.
// Generiamo un numero random (sempre da 1 a 5) per il computer (usando una funzione).
// Sommiamo i due numeri
// Stabiliamo se la somma dei due numeri è pari o dispari (usando una funzione)
// Dichiariamo chi ha vinto.

// Chiedo all'utente se sceglie pari o dispari
let userChoice = prompt('pari o dispari');
console.log(userChoice);


// Chiedo all'utente un numero da 1 a 5
let userNumber = Number(prompt('inserisci un numero da 1 a 5'));
console.log(userNumber);


// Genero un numero random per il pc (funzione 1)
let cpuNumber = generateRandomNumberCpu();
console.log('funzione che genera numero random pc:', cpuNumber);

function generateRandomNumberCpu() {
    return Math.floor(Math.random() * 5) + 1;
}

// Sommo i numeri
let sum = userNumber + cpuNumber;
console.log('somma', sum);


// Controllo se la somma dei due numeri è pari o dispari (funzione 2)
let sumResult = evenOrOdd(sum)
console.log('funzione che controlla se pari o dispari:', sumResult);


function evenOrOdd (sum) {
    if (sum % 2 === 0) {
        return 'pari';
        
    } else if (sum % 2 !== 0) {
        return 'dispari';
        
    }
}

// Dichiaro chi ha vinto (funzione 3)
let winOrLoss = winner()
console.log('funzione che dichiara il vincitore:', winOrLoss);


function winner(userChoice, sumResult) {
    if (userChoice === 'pari' && sumResult === 'pari') {
        return 'HAI VINTO'
    } else if (userChoice === 'dispari' && sumResult === 'dispari') {
        return 'HAI VINTO'
    } else {
        return 'HAI PERSO'
    }
}