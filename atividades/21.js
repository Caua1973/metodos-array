const listaNomes = ["Pedro", "Ana", "Gabriela", "Bruno", "Heitor", "Carla", "Eduarda", "Daniel"];

console.log("Original:", listaNomes);

listaNomes.sort();

listaNomes.reverse();

const resultadoString = listaNomes.join(" - ");
console.log(resultadoString);
