const marco = {
  name: "Marco",
  lastName: "Rossi",
  isAmbassador: true,
}

const paul = {
  name: "Paul",
  lastName: "Flynn",
  isAmbassador: false,
}

const amy = {
  name: "Amy",
  lastName: "Reed",
  isAmbassador: false,
}

const prices = [34, 5, 2]
const shippingCost = 50
let utenteCheEffettuaLAcquisto = amy //cambia il valore qui per provare se il tuo algoritmo funziona!




let total = 0;

for (let i = 0; i < prices.length; i++) {
  total += prices[i];
}

if (utenteCheEffettuaLAcquisto.isAmbassador) {
  total = total * 0.7
}
/* console.log(total) */

if (total < 100) {
  total += shippingCost
}
/* console.log("totale carello " + total) */

const utenti = []

utenti.push(marco, paul, amy)
console.log(utenti)

for (let i = 0; i < utenti.length; i++) {
  let utente = utenti[i]

  let nomeUtente = utente.name + " " + utente.lastName
  /* console.log(nomeUtente) */

  if (utente.isAmbassador) {
    console.log(nomeUtente + " l'utente è un ambassador")
  } else {
    console.log(nomeUtente + " non è un ambassador ")
  }
}

const utentiAmbassador = [];

for (let i = 0; i < utenti.length; i++) {
  let utente = utenti[i];

  if (utente.isAmbassador) {
    utentiAmbassador.push(utente);
  }
}

console.log("utente ambassador " , utentiAmbassador)
