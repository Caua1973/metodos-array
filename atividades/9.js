let frutasList = ["Maçã", "Banana", "Laranja", "Uva", "Manga"];

console.log("Antes:", frutasList); 

const indexLaranja = frutasList.indexOf("Laranja");
frutasList.splice(indexLaranja, 1);

console.log("Depois:", frutasList); 