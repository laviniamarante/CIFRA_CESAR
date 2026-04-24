function cifraCesar(texto, deslocamento) {
  let alfabeto = "abcdefghijklmnopqrstuvwxyz";
  let resultado = "";

  texto = texto.toLowerCase();

  for (let i = 0; i < texto.length; i++) {
    let letra = texto[i];

    if (alfabeto.includes(letra)) {
      let posicao = alfabeto.indexOf(letra);
      let novaPosicao = posicao + deslocamento;

      if (novaPosicao >= 26) {
        novaPosicao = novaPosicao - 26;
      }

      resultado += alfabeto[novaPosicao];
    } else {
      resultado += letra;
    }
  }

  return resultado;
}
// teste com o exemplo da atividade:
//console.log(cifraCesar("eu me remexo muito", 3));

