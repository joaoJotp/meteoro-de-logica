function ex001() {
  const c = Number(prompt("Informe a temperatura em °C:"));
  const f = (9 * c) / 5 + 32;
  alert("Temperatura em Fahrenheit: " + f);
}
function ex002() {
  const f = Number(prompt("Informe a temperatura em °F:"));
  const c = (f - 32) * 5 / 9;
  alert("Temperatura em Celsius: " + c);
}
function ex003() {
  const r = Number(prompt("Informe o raio da lata (mesma unidade):"));
  const h = Number(prompt("Informe a altura da lata (mesma unidade):"));
  const v = Math.PI * r * r * h;
  alert("Volume da lata: " + v);
}
function ex004() {
  const distancia = Number(prompt("Informe a distância da viagem em Km:"));

  const consumoLitros = distancia / 12;
  const kmPorLitro = 12;
  const litrosPor100km = (consumoLitros / distancia) * 100; 
  alert("Litros necessários: " + consumoLitros + "\nConsumo (Km/L): " + kmPorLitro);
}
function ex005() {
  const valor = Number(prompt("Informe o valor da prestação:"));
  const taxa = Number(prompt("Informe a taxa de juros mensal (em %):"));
  const tempo = Number(prompt("Informe o tempo em meses:"));
  const prestacao = valor + (valor * taxa / 100) * tempo;
  alert("Prestação em atraso: " + prestacao);
}
function ex006() {
  let a = prompt("Informe A:");
  let b = prompt("Informe B:");
  const aux = a;
  a = b;
  b = aux;
  alert("Após troca:\nA = " + a + "\nB = " + b);
}
function ex007() {
  const nums = [];
  for (let i = 1; i <= 4; i++) {
    nums.push(Number(prompt("Informe o " + i + "º número inteiro:")));
  }

  const soma = nums[0] + nums[1] + nums[2] + nums[3];
  let mults = "";
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      if (i !== j) {
        mults += nums[i] + " * " + nums[j] + " = " + (nums[i] * nums[j]) + "\n";
      }
    }
  }
  alert("Soma dos quatro números: " + soma + "\n\nMultiplicações (12 resultados):\n" + mults);
}
function ex008() {
  const c = Number(prompt("Comprimento:"));
  const l = Number(prompt("Largura:"));
  const a = Number(prompt("Altura:"));
  const v = c * l * a;
  alert("Volume da caixa: " + v);
}
function ex009() {
  const A = Number(prompt("Informe A (inteiro):"));
  const B = Number(prompt("Informe B (inteiro):"));
  const res = Math.pow(A - B, 2);
  alert("Quadrado da diferença (A - B)^2 = " + res);
}
function ex010() {
  const dolar = Number(prompt("Informe o valor em Dólares:"));
  const taxa = Number(prompt("Informe a cotação do Dólar (R$ por US$):"));
  const real = dolar * taxa;
  alert("Valor em reais: R$ " + real);
}
function ex011() {
  const real = Number(prompt("Informe o valor em Reais (R$):"));
  const taxa = Number(prompt("Informe a cotação do Dólar (R$ por US$):"));
  if (taxa === 0) {
    alert("Taxa inválida.");
    return;
  }
  const dolar = real / taxa;
  alert("Valor em dólares: US$ " + dolar);
}
function ex012() {
  const A = Number(prompt("Informe A:"));
  const B = Number(prompt("Informe B:"));
  const C = Number(prompt("Informe C:"));
  const res = A*A + B*B + C*C;
  alert("Soma dos quadrados: " + res);
}
function ex013() {
  const A = Number(prompt("Informe A:"));
  const B = Number(prompt("Informe B:"));
  const C = Number(prompt("Informe C:"));
  const res = Math.pow(A + B + C, 2);
  alert("Quadrado da soma: " + res);
}
function ex014() {
  const A = Number(prompt("Informe A:"));
  const B = Number(prompt("Informe B:"));
  const C = Number(prompt("Informe C:"));
  const D = Number(prompt("Informe D:"));
  const S = B + D;
  alert("Soma (B + D) = " + S);
}
function ex015() {
  const SM = Number(prompt("Informe o salário mensal (SM):"));
  const reaj = Number(prompt("Informe o percentual de reajuste (%):"));
  const NS = SM + (SM * reaj / 100);
  alert("Novo salário (NS): " + NS);
}
function ex016() {
  const votosA = Number(prompt("Votos do candidato A:"));
  const votosB = Number(prompt("Votos do candidato B:"));
  const votosC = Number(prompt("Votos do candidato C:"));
  const brancos = Number(prompt("Votos em branco:"));
  const eleitores = Number(prompt("Total de eleitores:"));
  const pctA = (votosA / eleitores) * 100;
  const pctBrancos = (brancos / eleitores) * 100;
  alert("Percentual do candidato A: " + pctA + "%\nPercentual de votos em branco: " + pctBrancos + "%");
}
function ex017() {

  let a = Number(prompt("Informe A:"));
  let b = Number(prompt("Informe B:"));
  let c = Number(prompt("Informe C:"));
 
  const arr = [a,b,c].sort(function(x,y){return x-y;});
  alert("Ordem crescente: " + arr.join(", "));
}
function ex018() {

  const n = Number(prompt("Informe um número inteiro:"));
  const tipo = (n % 2 === 0) ? "par" : "ímpar";
  alert("O número é " + tipo + ".");
}
function ex019() {

  const n1 = Number(prompt("Nota 1:"));
  const n2 = Number(prompt("Nota 2:"));
  const n3 = Number(prompt("Nota 3:"));
  const media = (n1 + n2 + n3) / 3;
  alert("Média = " + media + "\n" + (media >= 6 ? "Aprovado" : "Reprovado"));
}
function ex020() {

  const m = Number(prompt("Informe metros:"));
  const cm = m * 100;
  const mm = m * 1000;
  alert(m + " m = " + cm + " cm = " + mm + " mm");
}
function ex021() {
 
  const base = Number(prompt("Informe a base do triângulo:"));
  const altura = Number(prompt("Informe a altura do triângulo:"));
  const area = (base * altura) / 2;
  alert("Área do triângulo: " + area);
}
function ex022() {
 
  const r = Number(prompt("Informe o raio do círculo:"));
  const perimetro = 2 * Math.PI * r;
  const area = Math.PI * r * r;
  alert("Perímetro: " + perimetro + "\nÁrea: " + area);
}
function ex023() {
 
  let dias = Number(prompt("Informe a quantidade de dias:"));
  const anos = Math.floor(dias / 365);
  dias = dias % 365;
  const meses = Math.floor(dias / 30);
  dias = dias % 30;
  alert(anos + " ano(s), " + meses + " mês(es) e " + dias + " dia(s)");
}
function ex024() {
  const salario = Number(prompt("Informe o salário bruto:"));
  const inss = salario * 0.08; 
  const ir = salario * 0.11; 
  const liquido = salario - inss - ir;
  alert("Salário líquido estimado: " + liquido);
}
function ex025() {

  const n1 = Number(prompt("Nota 1:"));
  const n2 = Number(prompt("Nota 2:"));
  const n3 = Number(prompt("Nota 3:"));
  const media = (n1*2 + n2*3 + n3*5) / (2+3+5);
  alert("Média ponderada: " + media);
}
function ex026() {

  let out = "";
  for (let c = 0; c <= 100; c += 20) {
    const f = (9*c)/5 + 32;
    out += c + " °C = " + f + " °F\n";
  }
  alert(out);
}
function ex027() {

  const base = Number(prompt("Base do retângulo:"));
  const altura = Number(prompt("Altura do retângulo:"));
  const area = base * altura;
  const per = 2 * (base + altura);
  alert("Área: " + area + "\nPerímetro: " + per);
}
function ex028() {

  const preco = Number(prompt("Preço do produto:"));
  const desconto = Number(prompt("Percentual de desconto (%):"));
  const total = preco - (preco * desconto / 100);
  alert("Valor a pagar: " + total);
}
function ex029() {

  const N = Number(prompt("Informe N (inteiro positivo):"));
  let s = 0;
  for (let i=1;i<=N;i++) s += i;
  alert("Soma de 1 até " + N + " = " + s);
}
function ex030() {

  const ano = Number(prompt("Informe o ano:"));
  const bis = (ano % 400 === 0) || (ano % 4 === 0 && ano % 100 !== 0);
  alert(ano + (bis ? " é bissexto." : " não é bissexto."));
}
function ex031() {

  const capital = Number(prompt("Capital:"));
  const taxa = Number(prompt("Taxa (% a.m.):"));
  const tempo = Number(prompt("Tempo (meses):"));
  const montante = capital + (capital * taxa / 100) * tempo;
  alert("Montante (juros simples): " + montante);
}
function ex032() {

  let soma=0, cont=0;
  while (true) {
    const v = Number(prompt("Informe uma nota (negativo termina):"));
    if (v < 0) break;
    soma += v; cont++;
  }
  if (cont===0) alert("Nenhuma nota informada.");
  else alert("Média = " + (soma/cont));
}
function ex033() {
 
  let prod = 1;
  for (let i=1;i<=10;i+=2) prod *= i;
  alert("Produto dos ímpares de 1 a 10 = " + prod);
}
function ex034() {

  const N = Number(prompt("Informe N (>=1):"));
  let s=0;
  for (let i=2;i<=N;i+=2) s += i;
  alert("Soma dos pares até " + N + " = " + s);
}
function ex035() {

  const n = Number(prompt("Informe um número para tabuada:"));
  let out = "";
  for (let i=1;i<=10;i++) out += n + " x " + i + " = " + (n*i) + "\n";
  alert(out);
}
function ex036() {

  const n = Number(prompt("Informe um número inteiro (>1):"));
  if (n<=1) { alert("Não é primo."); return; }
  for (let i=2;i<=Math.sqrt(n);i++) {
    if (n % i === 0) { alert("Não é primo."); return; }
  }
  alert("É primo.");
}
function ex037() {

  const n = Number(prompt("Informe um inteiro positivo:"));
  let out = "Divisores de " + n + ":\n";
  for (let i=1;i<=n;i++) if (n % i === 0) out += i + "\n";
  alert(out);
}
function ex038() {
 
  let s = Number(prompt("Informe segundos totais:"));
  const hh = Math.floor(s / 3600);
  s = s % 3600;
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  alert(hh + "h:" + mm + "m:" + ss + "s");
}
function ex039() {

  let s = 0;
  for (let i=1;i<=100;i++) s += i;
  alert("Soma 1..100 = " + s);
}
function ex040() {

  const N = Number(prompt("Quantos valores deseja informar?"));
  let s=0;
  for (let i=0;i<N;i++) s += Number(prompt("Valor " + (i+1) + ":"));
  alert("Média = " + (s/N));
}
function ex041() {

  const N = Number(prompt("Quantos valores?"));
  let maior = -Infinity, menor = Infinity;
  for (let i=0;i<N;i++) {
    const v = Number(prompt("Valor " + (i+1) + ":"));
    if (v > maior) maior = v;
    if (v < menor) menor = v;
  }
  alert("Maior: " + maior + "\nMenor: " + menor);
}
function ex042() {

  let s=0;
  for (let i=2;i<=500;i+=2) s += i;
  alert("Somatório dos pares 1..500 = " + s);
}
function ex043() {
 
  let out = "";
  for (let i=1;i<=20;i+=2) out += i + "\n";
  alert(out);
}
function ex044() {

  let out = "";
  for (let i=1;i<200;i++) if (i % 4 === 0) out += i + "\n";
  alert(out);
}
function ex045() {

  let out = "";
  for (let e=0;e<=15;e++) out += "3^" + e + " = " + Math.pow(3,e) + "\n";
  alert(out);
}
function ex046() {

  const base = Number(prompt("Informe a base:"));
  const expo = Number(prompt("Informe o expoente (inteiro >=0):"));
  let res = 1;
  for (let i=0;i<expo;i++) res *= base;
  alert(base + "^" + expo + " = " + res);
}
function ex047() {
 
  function fatorial(n){ let p=1; for(let i=2;i<=n;i++) p*=i; return p; }
  let out = "";
  for (let i=1;i<=10;i+=2) out += i + "! = " + fatorial(i) + "\n";
  alert(out);
}
function ex048() {

  let total = 0;
  const qtd = Number(prompt("Quantos cômodos deseja informar?"));
  for (let i=0;i<qtd;i++) {
    const largura = Number(prompt("Largura do cômodo " + (i+1) + ":"));
    const comprimento = Number(prompt("Comprimento do cômodo " + (i+1) + ":"));
    total += largura * comprimento;
  }
  alert("Área total residencial = " + total);
}
function ex049() {

  let maior = -Infinity, menor = Infinity;
  while (true) {
    const v = Number(prompt("Informe um valor positivo (negativo termina):"));
    if (v < 0) break;
    if (v > maior) maior = v;
    if (v < menor) menor = v;
  }
  if (maior === -Infinity) alert("Nenhum valor informado.");
  else alert("Maior: " + maior + "\nMenor: " + menor);
}
function ex050() {

  const dividendo = Number(prompt("Dividendo:"));
  const divisor = Number(prompt("Divisor:"));
  if (divisor === 0) { alert("Divisor zero!"); return; }
  let contador = 0;
  let restante = dividendo;
  while (restante >= divisor) { restante -= divisor; contador++; }
  alert("Quociente inteiro: " + contador + "\nResto: " + restante);
}
function ex051() {
  let out = "";
  for (let i=15;i<=200;i++) out += i + "^2 = " + (i*i) + "\n";
  alert(out);
}
function ex052() {
  const n = Number(prompt("Número para tabuada:"));
  let out = "";
  for (let i=1;i<=10;i++) out += n + " x " + i + " = " + (n*i) + "\n";
  alert(out);
}
function ex053() {
  let s = 0;
  for (let i=1;i<=100;i++) s += i;
  alert("Soma 1..100 = " + s);
}
function ex054() {
  let s = 0;
  for (let i=2;i<=500;i+=2) s += i;
  alert("Somatório dos pares 1..500 = " + s);
}
function ex055() {
  let out = "";
  for (let i=1;i<=20;i+=2) out += i + "\n";
  alert(out);
}
function ex056() {
  let out = "";
  for (let i=1;i<200;i++) if (i % 4 === 0) out += i + "\n";
  alert(out);
}
function ex057() {
  let out = "";
  for (let e=0;e<=15;e++) out += "3^" + e + " = " + Math.pow(3,e) + "\n";
  alert(out);
}
function ex058() {
  const base = Number(prompt("Informe a base:"));
  const expo = Number(prompt("Informe o expoente (inteiro >=0):"));
  let res = 1;
  for (let i=0;i<expo;i++) res *= base;
  alert(base + "^" + expo + " = " + res);
}
function ex059() {
 
  const termos = 15;
  let a=0,b=1;
  let out = a + "\n" + b + "\n";
  for (let i=3;i<=termos;i++) { const c = a + b; out += c + "\n"; a = b; b = c; }
  alert(out);
}
function ex060() {

  let out = "";
  for (let c=10;c<=100;c+=10) out += c + " °C = " + ((9*c)/5 + 32) + " °F\n";
  alert(out);
}
function ex061() {

  function fatorial(n){ let p=1; for(let i=2;i<=n;i++) p*=i; return p; }
  let out = "";
  for (let i=1;i<=10;i+=2) out += i + "! = " + fatorial(i) + "\n";
  alert(out);
}

const btns = document.querySelectorAll(".exercise");

btns.forEach((btn) => {
  const num = btn.querySelector(".letter").textContent.padStart(3, "0");
  btn.addEventListener("click", () => {
    const funcName = `ex${num}`;
    if (typeof window[funcName] === "function") {
      window[funcName]();
    } else {
      console.error(`Função ${funcName} não existe!`);
    }
  });
});
  