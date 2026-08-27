let produtos = [
  "Arroz",
  "Feijão",
  "Macarrão",
  "Leite",
  "Café",
  "Açúcar"
];

console.log(produtos.includes("Café")); 

console.log(produtos.indexOf("Café")); 

let copiaParcial = produtos.slice(0, 3);
console.log(copiaParcial); 

let indexLeite = produtos.indexOf("Leite");
produtos.splice(indexLeite, 1);

console.log(produtos.join(", ")); 
