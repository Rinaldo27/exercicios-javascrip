
// 1. Constante e variável
const cidade = "São Paulo";
let temperatura = 28;
console.log(`Cidade: ${cidade}, Temperatura: ${temperatura}°C`);

// 2. Array de alunos
const alunos = [
  { nome: "Henrique", idade: 20 },
  { nome: "Rinaldo", idade: 22 },
  { nome: "Maria", idade: 19 }
];
console.log(`Segundo aluno: ${alunos[1].nome}`);

// 3. Funções
function dobro(n) {
  return n * 2;
}
const triplo = n => n * 3;
console.log(`Dobro de 4: ${dobro(4)}`);
console.log(`Triplo de 4: ${triplo(4)}`);

// 4. Array e métodos
const numeros = [1, 2, 3, 4, 5];
const dobrados = numeros.map(n => n * 2);
const pares = numeros.filter(n => n % 2 === 0);
console.log("Valores dobrados:", dobrados);
console.log("Valores pares:", pares);
numeros.forEach(n => console.log(`Valor: ${n}`));

// 5. Função assíncrona
async function buscarDados() {
  console.log("Buscando dados...");
  const dados = await new Promise(resolve => {
    setTimeout(() => {
      resolve("Dados QA automaçåo!");
    }, 2000);
  });
  console.log(dados);
}
buscarDados();
