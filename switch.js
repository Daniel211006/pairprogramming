let alimento = 'Gordura';
let mensagem = "";

switch (alimento) {
  case 'Proteína':
    mensagem = 'Carne, leite, aveia, amêndoas';
    console.log(mensagem);
    break;
  case 'Carboidrato':
    mensagem = 'Banana, batata doce, feijão, pão';
      console.log(mensagem);
    break;
  default:
    mensagem = 'Cuidado com a alimentação!';
    console.log(mensagem);
}