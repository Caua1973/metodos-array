let cores = ["Vermelho", "Azul", "Verde", "Amarelo"];

const indexVerde = cores.indexOf("Verde");
cores.splice(indexVerde, 1, "Roxo");

console.log(cores); 
