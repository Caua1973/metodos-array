let alunos = [
  "Lucas", "Mariana", "Gabriel", "Beatriz", "Matheus",
  "Larissa", "Thiago", "Camila", "Rodrigo", "Amanda"
];

console.log("1. 'Beatriz' existe?", alunos.includes("Beatriz"));

console.log("2. Posição do 'Gabriel':", alunos.indexOf("Gabriel"));

let grupoReduzido = alunos.slice(0, 4);
console.log("3. Parte da lista:", grupoReduzido);

let indexParaRemover = alunos.indexOf("Thiago");
alunos.splice(indexParaRemover, 1);
console.log("4. Lista após remover 'Thiago':", alunos);

alunos.splice(2, 0, "Felipe"); // Insere 'Felipe' no índice 2
console.log("5. Lista após inserir 'Felipe':", alunos);

alunos.sort();
console.log("6. Lista ordenada:", alunos);

alunos.reverse();
console.log("7. Lista invertida:", alunos);

console.log("8. Exibição final em texto:");
console.log(alunos.join(", "));