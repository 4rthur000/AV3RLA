const produtos = [];
const movimentos = [];
let idProduto = 1;
let idMovimento = 1;

function texto(pergunta) {
  return prompt(pergunta) || '';
}

function numero(pergunta, minimo, permitirZero, inteiro) {
  let valorNumerico;
  do {
    valorNumerico = Number(texto(pergunta).replace(',', '.'));
    if (!Number.isFinite(valorNumerico) || (inteiro && !Number.isInteger(valorNumerico)) || (permitirZero ? valorNumerico < minimo : valorNumerico <= minimo)) {
      console.log('Valor inválido. Tente novamente.');
    }
  } while (!Number.isFinite(valorNumerico) || (inteiro && !Number.isInteger(valorNumerico)) || (permitirZero ? valorNumerico < minimo : valorNumerico <= minimo));
  return valorNumerico;
}

function buscarProduto(identificador) {
  for (let indice = 0; indice < produtos.length; indice++) {
    if (produtos[indice].identificador === identificador) return produtos[indice];
  }
  return undefined;
}

function buscarMovimento(identificador) {
  for (let indice = 0; indice < movimentos.length; indice++) {
    if (movimentos[indice].identificador === identificador) return movimentos[indice];
  }
  return undefined;
}

function validar(nome, categoria, preco, minimo) {
  if (nome.trim() === '' || categoria.trim() === '') return false;
  else if (!Number.isFinite(preco) || preco <= 0 || minimo < 0) return false;
  return true;
}

function situacao(produto) {
  if (produto.quantidade === 0) return 'Sem estoque';
  else if (produto.quantidade <= produto.minimo && produto.quantidade > 0) return 'Estoque baixo';
  else return 'Estoque normal';
}

function mostrar(produto) {
  console.log(produto.identificador + ' | ' + produto.nome + ' | ' + produto.categoria + ' | R$ ' + produto.preco.toFixed(2) + ' | Quantidade: ' + produto.quantidade + ' | ' + situacao(produto));
  return produto.identificador;
}

function cadastrar() {
  const nome = texto('Nome: ');
  const categoria = texto('Categoria: ');
  const preco = numero('Preço: R$ ', 0, false, false);
  const minimo = numero('Estoque mínimo: ', 0, true, true);
  if (!validar(nome, categoria, preco, minimo)) {
    console.log('Nome/categoria obrigatórios; preço maior que zero e mínimo não negativo.');
    return false;
  }
  produtos.push({ identificador: idProduto, nome: nome, categoria: categoria, preco: preco, quantidade: 0, minimo: minimo });
  console.log('Produto cadastrado. ID: ' + idProduto);
  idProduto++;
  return true;
}

function listar() {
  if (produtos.length === 0) console.log('Nenhum produto cadastrado.');
  for (let indice = 0; indice < produtos.length; indice++) mostrar(produtos[indice]);
  return produtos.length;
}

function consultar() {
  const produto = buscarProduto(numero('ID do produto: ', 0, false, true));
  if (produto === undefined) console.log('Produto não encontrado.');
  else mostrar(produto);
  return produto;
}

function alterarProduto() {
  const produto = buscarProduto(numero('ID do produto: ', 0, false, true));
  if (produto === undefined) {
    console.log('Produto não encontrado.');
    return false;
  }
  const nome = texto('Novo nome: ');
  const categoria = texto('Nova categoria: ');
  const preco = numero('Novo preço: R$ ', 0, false, false);
  const minimo = numero('Novo estoque mínimo: ', 0, true, true);
  if (!validar(nome, categoria, preco, minimo)) {
    console.log('Dados inválidos.');
    return false;
  }
  produto.nome = nome;
  produto.categoria = categoria;
  produto.preco = preco;
  produto.minimo = minimo;
  console.log('Produto alterado.');
  return true;
}

function removerProduto() {
  const identificador = numero('ID do produto: ', 0, false, true);
  const produto = buscarProduto(identificador);
  let temMovimento = false;
  for (let indice = 0; indice < movimentos.length; indice++) {
    if (movimentos[indice].produtoId === identificador) temMovimento = true;
  }
  if (produto === undefined || produto.quantidade > 0 || temMovimento) {
    console.log('Produto não encontrado ou possui estoque/histórico.');
    return false;
  }
  for (let indice = 0; indice < produtos.length; indice++) {
    if (produtos[indice].identificador === identificador) produtos.splice(indice, 1);
  }
  console.log('Produto removido.');
  return true;
}

function registrarMovimento() {
  const tipo = texto('Entrada (E) ou saída (S): ').toUpperCase();
  const produto = buscarProduto(numero('ID do produto: ', 0, false, true));
  const quantidade = numero('Quantidade: ', 0, false, true);
  if (produto === undefined) {
    console.log('Produto não encontrado.');
    return false;
  } else if (tipo !== 'E' && tipo !== 'S') {
    console.log('Tipo inválido.');
    return false;
  } else if (tipo === 'S' && quantidade > produto.quantidade) {
    console.log('Saída negada: estoque insuficiente.');
    return false;
  }
  produto.quantidade += tipo === 'E' ? quantidade : -quantidade;
  movimentos.push({ identificador: idMovimento, produtoId: produto.identificador, tipo: tipo, quantidade: quantidade });
  console.log('Movimento ' + idMovimento + ' registrado. Saldo: ' + produto.quantidade);
  idMovimento++;
  return true;
}

function listarMovimentos() {
  if (movimentos.length === 0) console.log('Nenhum movimento registrado.');
  for (let indice = 0; indice < movimentos.length; indice++) {
    const movimento = movimentos[indice];
    const produto = buscarProduto(movimento.produtoId);
    console.log(movimento.identificador + ' | ' + (produto === undefined ? 'Produto removido' : produto.nome) + ' | ' + movimento.tipo + ' | ' + movimento.quantidade);
  }
  return movimentos.length;
}

function alterarMovimento() {
  const movimento = buscarMovimento(numero('ID do movimento: ', 0, false, true));
  if (movimento === undefined) {
    console.log('Movimento não encontrado.');
    return false;
  }
  const produto = buscarProduto(movimento.produtoId);
  const saldoBase = produto.quantidade + (movimento.tipo === 'E' ? -movimento.quantidade : movimento.quantidade);
  const tipo = texto('Novo tipo (E/S): ').toUpperCase();
  const quantidade = numero('Nova quantidade: ', 0, false, true);
  if (tipo !== 'E' && tipo !== 'S') {
    console.log('Tipo inválido.');
    return false;
  } else if (tipo === 'S' && quantidade > saldoBase) {
    console.log('Estoque insuficiente.');
    return false;
  }
  produto.quantidade = saldoBase + (tipo === 'E' ? quantidade : -quantidade);
  movimento.tipo = tipo;
  movimento.quantidade = quantidade;
  console.log('Movimento alterado. Saldo: ' + produto.quantidade);
  return true;
}

function removerMovimento() {
  const identificador = numero('ID do movimento: ', 0, false, true);
  const movimento = buscarMovimento(identificador);
  if (movimento === undefined) {
    console.log('Movimento não encontrado.');
    return false;
  }
  const produto = buscarProduto(movimento.produtoId);
  const saldo = produto.quantidade + (movimento.tipo === 'E' ? -movimento.quantidade : movimento.quantidade);
  if (saldo < 0) {
    console.log('Não é possível desfazer sem saldo negativo.');
    return false;
  }
  produto.quantidade = saldo;
  for (let indice = 0; indice < movimentos.length; indice++) {
    if (movimentos[indice].identificador === identificador) movimentos.splice(indice, 1);
  }
  console.log('Movimento removido. Saldo: ' + produto.quantidade);
  return true;
}

function relatorio() {
  if (produtos.length === 0) {
    console.log('Cadastre produtos primeiro.');
    return undefined;
  }
  let total = 0, valor = 0, maior = produtos[0], menor = produtos[0];
  const categorias = [], contagens = [];
  for (let indice = 0; indice < produtos.length; indice++) {
    const produto = produtos[indice];
    total += produto.quantidade;
    valor += produto.quantidade * produto.preco;
    if (produto.quantidade > maior.quantidade) maior = produto;
    if (produto.quantidade < menor.quantidade) menor = produto;
    let indiceCategoria = 0;
    while (indiceCategoria < categorias.length && categorias[indiceCategoria] !== produto.categoria) indiceCategoria++;
    if (indiceCategoria === categorias.length) {
      categorias.push(produto.categoria);
      contagens.push(1);
    } else contagens[indiceCategoria]++;
  }
  console.log('Produtos: ' + produtos.length + ' | Unidades: ' + total + ' | Valor: R$ ' + valor.toFixed(2));
  console.log('Média por produto: ' + (total / produtos.length).toFixed(2));
  console.log('Maior estoque: ' + maior.nome + ' (' + maior.quantidade + ')');
  console.log('Menor estoque: ' + menor.nome + ' (' + menor.quantidade + ')');
  for (let indice = 0; indice < categorias.length; indice++) console.log(categorias[indice] + ': ' + contagens[indice] + ' produto(s)');
  for (let indice = 0; indice < produtos.length; indice++) {
    if (produtos[indice].quantidade <= produtos[indice].minimo) console.log('Alerta: ' + produtos[indice].nome + ' - ' + situacao(produtos[indice]));
  }
  return total;
}

let opcao = '';
while (opcao !== '0') {
  opcao = texto('\n1 Cadastrar | 2 Listar | 3 Consultar | 4 Alterar produto | 5 Remover produto\n6 Movimento | 7 Histórico | 8 Alterar movimento | 9 Remover movimento | 10 Relatório | 0 Sair\nOpção: ');
  switch (opcao) {
    case '1': cadastrar(); break;
    case '2': listar(); break;
    case '3': consultar(); break;
    case '4': alterarProduto(); break;
    case '5': removerProduto(); break;
    case '6': registrarMovimento(); break;
    case '7': listarMovimentos(); break;
    case '8': alterarMovimento(); break;
    case '9': removerMovimento(); break;
    case '10': relatorio(); break;
    case '0': console.log('Sistema encerrado.'); break;
    default: console.log('Opção inválida.');
  }
}
