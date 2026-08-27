let playlist = [
  "Numb",
  "In The End",
  "Enter Sandman",
  "Fear of the Dark",
  "Breaking the Law",
  "Master of Puppets",
  "The Trooper",
  "Paranoid"
];

let opcao = "";

while (opcao !== "0") {
  opcao = prompt(
    "===== MINHA PLAYLIST =====\n\n" +
    "1 - Pesquisar música\n" +
    "2 - Criar seleção\n" +
    "3 - Remover música\n" +
    "4 - Inserir música\n" +
    "5 - Ordenar A-Z\n" +
    "6 - Inverter playlist\n" +
    "7 - Exibir playlist\n" +
    "0 - Sair\n\n" +
    "Escolha uma opção:"
  );

  switch (opcao) {
    case "1": {
      let nomeBusca = prompt("Digite o nome da música que deseja pesquisar:");
      if (playlist.includes(nomeBusca)) {
        let posicao = playlist.indexOf(nomeBusca);
        alert(`A música "${nomeBusca}" está na playlist na posição (índice): ${posicao}`);
      } else {
        alert(`A música "${nomeBusca}" não foi encontrada na playlist.`);
      }
      break;
    }

    case "2": {
      let inicio = Number(prompt("Digite a posição inicial da seleção:"));
      let fim = Number(prompt("Digite a posição final da seleção (exclusivo):"));
      
      let selecao = playlist.slice(inicio, fim);
      alert("Nova playlist selecionada:\n" + selecao.join(" | "));
      break;
    }

    case "3": {
      let posRemover = Number(prompt("Digite a posição da música que deseja remover:"));
      if (posRemover >= 0 && posRemover < playlist.length) {
        let musicaRemovida = playlist[posRemover];
        alert(`A música "${musicaRemovida}" será removida.`);
        playlist.splice(posRemover, 1);
        alert("Música removida com sucesso!");
      } else {
        alert("Posição inválida!");
      }
      break;
    }

    case "4": {
      let novaMusica = prompt("Digite o nome da nova música:");
      let posInserir = Number(prompt("Digite a posição onde a música deve ser inserida:"));
      
      playlist.splice(posInserir, 0, novaMusica);
      alert(`Música "${novaMusica}" inserida na posição ${posInserir}!`);
      break;
    }

    case "5": {
      playlist.sort();
      alert("Playlist organizada em ordem alfabética!");
      break;
    }

    case "6": {
      playlist.reverse();
      alert("Ordem da playlist invertida!");
      break;
    }

    case "7": {
      let exibicao = playlist.join(" | ");
      alert("Playlist atual:\n" + exibicao);
      break;
    }

    case "0":
      alert("Saindo do sistema de gerenciamento. Até mais!");
      break;

    default:
      alert("Opção inválida! Tente novamente.");
      break;
  }
}