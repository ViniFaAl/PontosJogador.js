import entradaDados from "readline-sync";

let jogadores = ["Alice", "Bob", "Carlos"];
let pontos = 0;

console.log("=== Menu ===");
console.log("1 - Mostrar jogador");
console.log("2 - Adicionar ponto");
console.log("3 - Remover ponto");

let opcao = entradaDados.questionInt("Escolha uma opcao: ");

switch (opcao) {
  case 1: // mostrar jogador e pontos
    console.log("Jogador: " + jogadores[0] + ", Pontos: " + pontos);
    break;

  case 2: // adicionar ponto usando ++
    pontos++;
    console.log("Jogador: " + jogadores[0] + ", Pontos: " + pontos);
    break;

  case 3: // remover ponto usando -- com if
    if (pontos < 0) {
        pontos--;
    } else {
      console.log("Não é possível remover pontos!");
    }
    console.log("Jogador: " + jogadores[0] + ", Pontos: " + pontos);
    break;

  default:
    console.log("Opção inválida");
}
