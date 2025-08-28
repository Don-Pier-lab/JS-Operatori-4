// Numero totale di gatti
let totaleGatti = 44; 

// Numero di gatti in una fila
let gattiInFila = 6; 

// Quante file si possono fare
let numeroFile = Math.floor(totaleGatti / gattiInFila);

// Quanti gatti mancano per riempire una nuova fila
let gattiMancanti = gattiInFila - (totaleGatti % gattiInFila);

let gattiFuori = totaleGatti % gattiInFila;

console.log("Ci sono " + numeroFile + " file di gatti e ne mancano " + gattiMancanti + " per una nuova fila, con un avanzo di " + gattiFuori);
