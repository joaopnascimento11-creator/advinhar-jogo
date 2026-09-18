function AdivinharNumero() {
  alert("Adivinhe um numero de 1 a 100");

  
  let numeroSecreto = Math.floor(Math.random() * 100) + 1; 
  let resposta; 

  
  while (resposta != numeroSecreto) {
    resposta = prompt("Qual é o seu palpite?");


    if (resposta === null) return; 

    
    if (resposta < numeroSecreto) {
      alert("Mais alto! Tente novamente");
    } else if (resposta > numeroSecreto) 
      alert("Mais baixo! Tente novamente");
    }
  
  alert("Parabens! você acertou");

}