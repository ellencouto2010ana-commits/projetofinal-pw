// =========================
// VELVET CAKE
// =========================

let produtos = JSON.parse(
localStorage.getItem("produtos")
) || [

{
id:1,
nome:"Red Velvet Premium",
preco:89.90,
imagem:"images/red-velvet.jpg",
categoria:"bolos",
favorito:false
},

{
id:2,
nome:"Bolo de Morango",
preco:79.90,
imagem:"images/bolo-morango.jpg",
categoria:"bolos",
favorito:false
},

{
id:3,
nome:"Cupcake Gourmet",
preco:14.90,
imagem:"images/cupcake.jpg",
categoria:"cupcakes",
favorito:false
},

{
id:4,
nome:"Brigadeiro Gourmet",
preco:3.50,
imagem:"images/brigadeiro.jpg",
categoria:"docinhos",
favorito:false
},

{
id:5,
nome:"Pavê Especial",
preco:24.90,
imagem:"images/pave.jpg",
categoria:"sobremesas",
favorito:false
}

];

let carrinho = JSON.parse(
localStorage.getItem("carrinho")
) || [];

// =========================

window.onload = () => {

renderizarProdutos();

renderizarTabela();

atualizarContadores();

calcularBolo();

};

// =========================

function salvarDados(){

localStorage.setItem(
"produtos",
JSON.stringify(produtos)
);

localStorage.setItem(
"carrinho",
JSON.stringify(carrinho)
);

}

// =========================
// PRODUTOS
// =========================

function renderizarProdutos(){

const lista =
document.getElementById(
"listaProdutos"
);

lista.innerHTML = "";

produtos.forEach(produto=>{

lista.innerHTML += criarCard(produto);

});

}

// =========================

function criarCard(produto){

return `

<div class="produto-card">

<div
class="favorito"
onclick="favoritar(${produto.id})">

${produto.favorito ? "❤️" : "🤍"}

</div>

<img src="${produto.imagem}">

<h3>

${produto.nome}

</h3>

<p>

Produto artesanal premium

</p>

<h4>

R$ ${produto.preco.toFixed(2)}

</h4>

<div class="acoes">

<button
onclick="adicionarCarrinho(${produto.id})">

<i class="fa-solid fa-cart-shopping"></i>

</button>

</div>

</div>

`;

}

// =========================
// FILTROS
// =========================

function filtrarProdutos(categoria){

const lista =
document.getElementById(
"listaProdutos"
);

lista.innerHTML = "";

let filtrados;

if(categoria === "todos"){

filtrados = produtos;

}else{

filtrados =
produtos.filter(
produto =>
produto.categoria === categoria
);

}

filtrados.forEach(produto=>{

lista.innerHTML += criarCard(produto);

});

}

// =========================
// FAVORITOS
// =========================

function favoritar(id){

const produto =
produtos.find(
p => p.id === id
);

produto.favorito =
!produto.favorito;

salvarDados();

renderizarProdutos();

atualizarContadores();

}

// =========================

function abrirFavoritos(){

const favoritos =
produtos.filter(
p => p.favorito
);

const lista =
document.getElementById(
"listaFavoritos"
);

lista.innerHTML = "";

if(favoritos.length === 0){

lista.innerHTML = `

<p>

Nenhum produto favoritado.

</p>

`;

}else{

favoritos.forEach(item=>{

lista.innerHTML += `

<div class="item-modal">

<img
src="${item.imagem}">

<span>

${item.nome}

</span>

</div>

`;

});

}

document.getElementById(
"modalFavoritos"
).style.display = "flex";

}

// =========================

function fecharModal(id){

document.getElementById(id)
.style.display = "none";

}

// =========================

function atualizarContadores(){

const favoritos =
produtos.filter(
p => p.favorito
);

document.getElementById(
"favoritosCount"
).innerText =
favoritos.length;

document.getElementById(
"cartCount"
).innerText =
carrinho.length;

}
// =========================
// CARRINHO
// =========================

function adicionarCarrinho(id){

const produto =
produtos.find(
p => p.id === id
);

carrinho.push(produto);

salvarDados();

atualizarContadores();

alert(
produto.nome +
" adicionado ao carrinho!"
);

}

function removerCarrinho(index){

carrinho.splice(index,1);

salvarDados();

abrirCarrinho();

atualizarContadores();

}

function abrirCarrinho(){

const lista =
document.getElementById(
"listaCarrinho"
);

const totalElemento =
document.getElementById(
"totalCarrinho"
);

lista.innerHTML = "";

let total = 0;

if(carrinho.length === 0){

lista.innerHTML = `

<p>

Seu carrinho está vazio.

</p>

`;

}

carrinho.forEach(
(item,index)=>{

total += item.preco;

lista.innerHTML += `

<div class="item-modal">

<img
src="${item.imagem}"
alt="${item.nome}">

<div>

<h4>

${item.nome}

</h4>

<p>

R$ ${item.preco.toFixed(2)}

</p>

</div>

<button
onclick="removerCarrinho(${index})">

❌

</button>

</div>

`;

});

totalElemento.innerHTML =
"R$ " +
total.toFixed(2);

document.getElementById(
"modalCarrinho"
).style.display = "flex";

}

// =========================
// ADMINISTRADOR
// =========================

function adicionarProduto(){

const nome =
document.getElementById(
"nome"
).value;

const preco =
document.getElementById(
"preco"
).value;

const imagem =
document.getElementById(
"imagem"
).value;

const categoria =
document.getElementById(
"categoria"
).value;

if(
nome === "" ||
preco === "" ||
imagem === ""
){

alert(
"Preencha todos os campos!"
);

return;

}

produtos.push({

id:Date.now(),

nome:nome,

preco:Number(preco),

imagem:imagem,

categoria:categoria,

favorito:false

});

salvarDados();

renderizarProdutos();

renderizarTabela();

limparCampos();

alert(
"Produto adicionado!"
);

}

// =========================

function editarProduto(index){

const novoNome =
prompt(
"Nome:",
produtos[index].nome
);

const novoPreco =
prompt(
"Preço:",
produtos[index].preco
);

const novaImagem =
prompt(
"Imagem:",
produtos[index].imagem
);

const novaCategoria =
prompt(
"Categoria:",
produtos[index].categoria
);

if(novoNome){

produtos[index].nome =
novoNome;

produtos[index].preco =
Number(novoPreco);

produtos[index].imagem =
novaImagem;

produtos[index].categoria =
novaCategoria;

salvarDados();

renderizarProdutos();

renderizarTabela();

}

}

// =========================

function excluirProduto(index){

if(
confirm(
"Deseja excluir?"
)
){

produtos.splice(index,1);

salvarDados();

renderizarProdutos();

renderizarTabela();

}

}

// =========================

function renderizarTabela(){

const tabela =
document.getElementById(
"tabelaProdutos"
);

if(!tabela) return;

tabela.innerHTML = "";

produtos.forEach(
(produto,index)=>{

tabela.innerHTML += `

<tr>

<td>

<img
src="${produto.imagem}"
width="80">

</td>

<td>

${produto.nome}

</td>

<td>

${produto.categoria}

</td>

<td>

R$ ${produto.preco.toFixed(2)}

</td>

<td>

<button
onclick="editarProduto(${index})">

Editar

</button>

<button
onclick="excluirProduto(${index})">

Excluir

</button>

</td>

</tr>

`;

});

}

// =========================

function limparCampos(){

document.getElementById(
"nome"
).value = "";

document.getElementById(
"preco"
).value = "";

document.getElementById(
"imagem"
).value = "";

}

// =========================
// MONTE SEU BOLO
// =========================

function calcularBolo(){

const massa =
Number(
document.getElementById(
"massa"
).value
);

const recheio =
Number(
document.getElementById(
"recheio"
).value
);

const cobertura =
Number(
document.getElementById(
"cobertura"
).value
);

const decoracao =
Number(
document.getElementById(
"decoracao"
).value
);

const tamanho =
Number(
document.getElementById(
"tamanho"
).value
);

const total =

massa +
recheio +
cobertura +
decoracao +
tamanho;

document.getElementById(
"valorBolo"
).innerHTML =

"R$ " +
total.toFixed(2);

}

// =========================
// ATUALIZAÇÃO AUTOMÁTICA
// =========================

document.addEventListener(
"change",
()=>{

if(
document.getElementById(
"massa"
)
){

calcularBolo();

}

}
);

// =========================
// FECHAR MODAL AO CLICAR FORA
// =========================

window.onclick = function(event){

const modalCarrinho =
document.getElementById(
"modalCarrinho"
);

const modalFavoritos =
document.getElementById(
"modalFavoritos"
);

if(
event.target === modalCarrinho
){

modalCarrinho.style.display =
"none";

}

if(
event.target === modalFavoritos
){

modalFavoritos.style.display =
"none";

}

};