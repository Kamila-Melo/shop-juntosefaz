# Linhas & Lendas

Loja virtual de crochê e amigurumi. A pessoa navega pelos produtos, monta o carrinho e finaliza a compra em um checkout com pagamento simulado e identificado como demonstração.

## O que funciona

- Vitrine com 8 produtos, com foto, nome, descrição e preço em reais (pt-BR)
- Carrinho em modal lateral: adicionar, aumentar/diminuir quantidade, remover item, limpar e total atualizado
- Carrinho persistido em `localStorage` (sobrevive ao recarregar a página)
- Checkout com resumo do pedido (quantidade, subtotal, frete e desconto de 5% no Pix) e formulário com validação de e-mail e CEP
- Pagamento simulado (mock identificado) com estado de processamento, tela de sucesso e mensagem de erro
- Checkout com carrinho vazio mostra aviso e caminho de volta para a loja
- Layout responsivo, conferido em 375px

## Tecnologias

React, TypeScript e Vite, com `react-router-dom` para as rotas (`/`, `/checkout` e `/sucesso`). O estado do carrinho fica em um `CartContext` (Context API), que é a única fonte de verdade para a vitrine, o modal e o checkout — por isso os três nunca mostram totais diferentes.

## Como rodar

```bash
npm install
npm run dev
```

Depois abra o endereço que o Vite mostrar no terminal.

## Sobre o pagamento (mock)

As gateways indicadas no enunciado (Juntos Se Faz e Pagsmile) são APIs REST que exigem credencial secreta de servidor (token privado / chave secreta). Credencial secreta não pode ir no front-end, porque qualquer pessoa abriria o código no navegador e pegaria a chave. Não há SDK JavaScript, checkout hospedado nem chave pública para navegador nas documentações oficiais consultadas.

Por isso, como o próprio enunciado prevê, o pagamento aqui é um mock claramente identificado, isolado em um serviço próprio (`src/services/payment.ts`). Para ligar a integração oficial, o caminho é um back-end (ou função serverless) que guarde a credencial e chame a API; as páginas não precisariam mudar.

Nenhum dado real de pagamento é pedido ou salvo: nada de CPF, número de cartão de verdade ou senha. Os campos de cartão são de demonstração.

## Uso de IA

Usei IA como apoio durante o desenvolvimento, e registro isso com honestidade: explicações de conceitos (Context API, gateway, persistência), revisão de código que eu escrevi, ajuda para organizar a ordem dos passos e os commits, o arquivo de dados dos produtos, a paleta, o logo e o favicon. As ilustrações do mini polvo, da bolsa transversal e do tapete de banheiro foram geradas com IA, porque são peças que eu não tenho fotografadas; as demais fotos são de peças minhas. As decisões de produto e de interface, e o código da loja, do carrinho e do checkout, são meus.
