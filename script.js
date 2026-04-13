
const contador = document.getElementById("contador");

if (contador) {
  const dataEvento = new Date("July 20, 2026 18:00:00").getTime();

  setInterval(() => {
    const agora = new Date().getTime();
    const diferenca = dataEvento - agora;

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
    const segundos = Math.floor((diferenca / 1000) % 60);

    contador.innerHTML = `Faltam ${dias}d ${horas}h ${minutos}m ${segundos}s`;
  }, 1000);
}


const tipoIngresso = document.getElementById("tipoIngresso");
const quantidade = document.getElementById("quantidade");
const precoTotal = document.getElementById("precoTotal");

function calcularPreco() {
  if (!tipoIngresso || !quantidade || !precoTotal) return;

  const preco = Number(tipoIngresso.value);
  const qtd = Number(quantidade.value);

  if (preco > 0 && qtd > 0) {
    const total = preco * qtd;
    precoTotal.innerText = `Total: R$ ${total}`;
  } else {
    precoTotal.innerText = "Total: R$ 0";
  }
}


if (tipoIngresso) tipoIngresso.addEventListener("change", calcularPreco);
if (quantidade) quantidade.addEventListener("input", calcularPreco);