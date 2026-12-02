# Controle de Estoque

## Como executar no Programiz

Abra o [compilador JavaScript do Programiz](https://www.programiz.com/javascript/online-compiler/), substitua o conteúdo inicial pelo código de `sistema.js` e clique em **Run**. O sistema solicita as entradas em janelas `prompt()` e mostra as respostas na saída.

Os dados são mantidos em memória enquanto o programa está aberto. Ao encerrar, cadastros e movimentações são apagados, conforme o escopo da disciplina, que não exige persistência em arquivo ou banco de dados.

## Ficha da proposta

### Nome do sistema

Controle de Estoque

### Descrição

O sistema organiza produtos de um pequeno comércio e registra entradas e saídas de unidades. Sem esse controle, fica mais difícil saber a quantidade disponível, identificar produtos que precisam de reposição e acompanhar o histórico das movimentações.

O usuário pode cadastrar, consultar, alterar e remover produtos, além de registrar e consultar movimentações. O sistema impede saídas acima do saldo disponível e impede a remoção de produtos com estoque ou histórico associado.

O relatório apresenta a quantidade de produtos por categoria, unidades e valor total em estoque, média de unidades por produto e produtos com maior e menor quantidade. Também mostra alertas de estoque baixo ou zerado.

### Tipos de dados

- `string`: nome, categoria, tipo da movimentação e data.
- `number`: identificadores, preço, quantidade, estoque mínimo, contagens e acumuladores.
- `boolean`: resultado de validações e controle do menu.
- `object`: registro de produto, movimentação e resultado de validação.
- `array`: conjuntos de produtos, movimentações, categorias e contagens.

### Requisitos funcionais

1. Cadastrar produtos informando nome, categoria, preço e estoque mínimo; o estoque inicial é zero.
2. Listar e consultar produtos, apresentando seus dados, saldo e situação do estoque.
3. Alterar os dados descritivos de um produto sem apagar o saldo atual.
4. Remover um produto somente quando não houver saldo nem movimentações associadas.
5. Registrar entradas e saídas, atualizando o saldo e guardando data, tipo, quantidade e produto relacionado.
6. Consultar, alterar e remover movimentações; ao alterar ou remover, o sistema recalcula o efeito no saldo quando isso for possível.
7. Gerar relatório com contagens por categoria, totais, média, máximo, mínimo e alertas de reposição.

### Regras de negócio

1. Nome e categoria são obrigatórios, o preço deve ser maior que zero e o estoque mínimo não pode ser negativo.
2. Uma saída só é registrada se o produto existir, o tipo informado for válido e houver quantidade suficiente.
3. Produto com saldo positivo ou histórico de movimentações não pode ser removido.
4. Uma entrada não pode ser desfeita se o saldo atual for menor que a quantidade daquela entrada, pois isso faria o saldo ficar negativo.
5. Produto zerado é classificado como “Sem estoque”; produto positivo até o limite mínimo é “Estoque baixo”; os demais são “Estoque normal”.

### Integrantes

- Integrante 1: preencher nome completo e matrícula.
- Integrante 2: preencher nome completo e matrícula (se houver).
- Integrante 3: preencher nome completo e matrícula (se houver).

## Registro de testes

O enunciado pede que o grupo execute testes e registre os resultados obtidos. Os primeiros casos foram executados com o programa; os demais seguem pendentes para execução manual pelo grupo. Atualizem a coluna “Obtido” conforme os testes forem realizados.

| Entrada / ação | Resultado esperado | Obtido |
|---|---|---|
| Abrir o sistema e escolher `2` sem produtos cadastrados | Informar que não há produtos cadastrados | A executar pelo grupo |
| Cadastrar produto com nome vazio | Recusar ou solicitar correção; não criar produto inválido | A executar pelo grupo |
| Cadastrar produto válido | Criar produto com ID e estoque zero | Aprovado: produto cadastrado com ID 1 |
| Registrar entrada de 5 unidades | Saldo do produto passa a 5 | Aprovado: estoque atual 5 |
| Registrar saída de 9 unidades com saldo 5 | Negar a saída e manter saldo em 5 | A executar pelo grupo |
| Registrar saída de 4 unidades com saldo 10 | Registrar a saída e deixar saldo em 6 | A executar pelo grupo |
| Alterar uma movimentação existente | Atualizar tipo/quantidade e recalcular o saldo | A executar pelo grupo |
| Remover uma movimentação existente | Remover o registro e desfazer seu efeito no saldo | A executar pelo grupo |
| Gerar relatório após os casos acima | Mostrar totais, média, categoria e máximo/mínimo com produto associado | Aprovado: total 5, valor R$ 50.00, média 5, Alimentos: 1, maior/menor Arroz (5) |
| Remover produto com movimentação associada | Impedir remoção e preservar produto/histórico | A executar pelo grupo |
| Escolher opção inexistente no menu | Informar opção inválida e reapresentar o menu | A executar pelo grupo |

## Decisões de projeto e desafios

Produtos e movimentações ficam em arrays separados e relacionados pelo identificador do produto. Assim, cada entrada ou saída preserva seu próprio registro, enquanto o produto mantém o saldo atual. A remoção de uma movimentação tenta reverter o saldo e bloqueia a operação quando a reversão deixaria o estoque negativo.

O principal cuidado foi manter o saldo coerente com o histórico: saídas maiores que o saldo são recusadas e produtos com movimentações não podem ser apagados. Os dados não persistem após o encerramento, uma limitação adequada ao escopo solicitado, mas que deve ser considerada se o sistema fosse usado em um comércio real.

