/* Crie criarSaudacao(saudacao), que devolve uma função que recebe um nome. Esperado: criarSaudacao("Olá")("Ana") devolve "Olá, Ana!", e criarSaudacao("Bom dia")("Bia") devolve "Bom dia, Bia!".
Crie criarContadorDe(passo), que devolve uma função que soma passo ao total a cada chamada, começando de 0. Esperado: const porDois = criarContadorDe(2), depois porDois() devolve 2 e porDois() de novo devolve 4. Já criarContadorDe(5)() devolve 5, independente do outro.
Desafio: crie comCache(fn), que recebe uma função de um argumento e devolve uma nova versão dela. Se a nova versão for chamada de novo com um argumento que já foi calculado, devolve o resultado guardado sem chamar a fn outra vez. Dica: o objeto que guarda os resultados vive dentro da closure. 

let chamadas = 0;
const quadrado = (n) => {
  chamadas++;
  return n * n;
};
const quadradoCache = comCache(quadrado);

console.log(quadradoCache(4)); // 16
console.log(quadradoCache(4)); // 16
console.log(quadradoCache(5)); // 25
console.log(chamadas);         // 2
*/

const criarSaudacao = (saudacao) => {
  return (nome) => {
    return `${saudacao}, ${nome}!`;
  };
};

const criarContadorDe = (passo) => {
  let total = 0;
  return () => {
    total += passo;
    return total;
  };
};

const porDois = criarContadorDe(2);
porDois();
porDois();
porDois();
console.log(`porDois chamada 4 vezes: ${porDois()}`);
const porCinco = criarContadorDe(5);
porCinco();
porCinco();
porCinco();
console.log(`porCinco chamada 4 vezes: ${porCinco()}`);

const comCache = (fn) => {
  const cache = {};
  return (argumento) => {
    if (cache[argumento] === undefined) {
      cache[argumento] = fn(argumento);
    }
    return cache[argumento];
  };
};

let chamadas = 0;
const quadrado = (n) => {
  chamadas++;
  return n * n;
};
const quadradoCache = comCache(quadrado);

console.log(quadradoCache(4));
console.log(quadradoCache(4));
console.log(quadradoCache(5));

console.log(`Quantidade de chamadas: ${chamadas}`);
