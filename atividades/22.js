let playlist = [
  "Song A", "Song B", "Song C", "Song D",
  "Song E", "Song F", "Song G", "Song H"
];

console.log("Existe 'Song C'?", playlist.includes("Song C")); // true

console.log("Posição de 'Song C':", playlist.indexOf("Song C")); // 2

let selecao = playlist.slice(1, 4);
console.log("Seleção:", selecao);

let indexRemover = playlist.indexOf("Song D");
playlist.splice(indexRemover, 1);

playlist.sort();

playlist.reverse();

console.log(playlist.join("\n"));