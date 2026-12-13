---
title: "Testei o GPT-6.3 Astra no meu site e preferi a V2 do Opus"
slug: gpt-6-3-astra-site-opus
pubDate: 2026-12-13T14:58:21.173-03:00
author: Douglas Lopes
category: Inteligencia Artificial
draft: true
scheduled: false
meta_description: "No meu primeiro teste com o GPT-6.3 Astra, preferi a versão do Opus. Veja o que a OpenAI comparou em 855 pedidos de sites e como avaliar o seu."
description: "No meu primeiro teste com o GPT-6.3 Astra, preferi a versão do Opus. Veja o que a OpenAI comparou em 855 pedidos de sites e como avaliar o seu."
image: ../../assets/images/posts/gpt-6-3-astra-site-opus.jpg
readingTime: 3 min
featured_image:
  prompt: "Ilustração conceitual gerada com Codex image_gen. Fotografia editorial conceitual de uma bancada de designer de sites vista de cima, com dois protótipos físicos de uma mesma página feitos de camadas de papel recortado, um retângulo largo e outro estreito de celular. Em ambos, uma mesma forma abstrata de sol laranja sobre montanhas azuis, com áreas de texto representadas apenas por linhas sem letras e uma pequena peça quadrada azul encaixada em lugares diferentes. Uma mão reposiciona uma das peças com uma pinça; sombras de papel real, madeira clara e iluminação lateral suave, composição limpa e marcante, sem dispositivos eletrônicos, sem telas, tipografia ou marcas."
  alt: "Dois layouts de papel, um para computador e outro para celular. Uma mão usa uma pinça para posicionar o botão azul na versão menor."
  generated_path: src/assets/images/posts/gpt-6-3-astra-site-opus.jpg
keyword_principal: GPT-6.3 Astra
content_type: noticia
cluster: ia-para-programacao
assunto: GPT-6.3 Astra no redesign de uma página inicial
intencao_busca: Entender o lançamento da OpenAI e comparar duas versões de um site geradas por IA
decisao_do_leitor: Decidir como avaliar uma proposta de redesign antes de adotar o código
fato_novo: "A OpenAI lançou o GPT-6.3 Astra em 11 de dezembro e divulgou preferências sobre sites gerados pelo modelo em comparação ao GPT-6.2 Astra. No primeiro teste do DougDesign, Douglas preferiu a versão do Opus."
canonical_role: apoio
internal_links:
  to:
    - /12-erros-design-landing-page-conversao/
    - /css-container-queries-como-usar-responsivo/
    - /vibe-coding-riscos-ia-programacao/
  from_needed:
    - /12-erros-design-landing-page-conversao/
    - /vibe-coding-riscos-ia-programacao/
quality_notes:
  below_word_target_reason: "Notícia com uma primeira impressão e um roteiro de comparação. O teste individual não fornece dados para um ranking de modelos."
canibalizacao:
  status: revisado
  resumo: "O intent check não encontrou conflito. As páginas relacionadas tratam de outros modelos, prototipagem ou programação com IA, sem cobrir o lançamento do Astra 6.3 e a primeira impressão no DougDesign."
fontes_oficiais:
  - https://openai.com/index/introducing-gpt-6-3-astra/
  - https://help.openai.com/pt-br/articles/9624314-model-release-notes
  - https://x.com/DougLopesReal/status/2131512735561056583
---

Pedi ao **GPT-6.3 Astra** pra melhorar a página inicial do DougDesign. Pra ser sincero, [preferi a V2 do Opus](https://x.com/DougLopesReal/status/2131512735561056583). Foi meu primeiro teste com o Astra e, por enquanto, ele não me surpreendeu.

O curioso é que a OpenAI destacou justamente a criação de sites no [anúncio do GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/). Em uma avaliação com **855 pedidos de criação de sites**, os avaliadores preferiram o resultado do 6.3 em quase quatro de cada cinco comparações. Mas o outro modelo dessa comparação era o **GPT-6.2 Astra**, não o Opus.

## O que a OpenAI lançou

Em [11 de dezembro de 2026](https://help.openai.com/pt-br/articles/9624314-model-release-notes), a OpenAI anunciou o GPT-6.3 Astra. A empresa começou a liberar o modelo no ChatGPT e no Codex para os planos Plus, Pro, Business, Edu e Enterprise. Na API, o identificador é `gpt-6.3-astra`.

Uma das melhorias que a OpenAI destaca é a capacidade de seguir as convenções de um projeto que já existe. Pra quem trabalha com front-end, essa é a parte que eu colocaria à prova. Começar um site do zero é uma coisa. Refazer a página sem quebrar a calculadora de orçamento que já funciona é outra.

## O que eu compararia além do print

No [site do estúdio](https://dougdesign.com.br/), dá pra escolher um serviço, ver quanto ele pode custar e levar o pedido pro WhatsApp. Um [erro na página de orçamento](/12-erros-design-landing-page-conversao/) pode custar um cliente mesmo que o layout fique bonito.

**Foi um teste só.** Pra comparar duas versões de um site de um jeito mais justo, eu faria o seguinte.

### Comece com o mesmo projeto e o mesmo pedido

Faça duas cópias do mesmo commit. Entregue os mesmos arquivos e referências aos dois modelos. Guarde a primeira resposta de cada um antes de pedir ajustes. Um exemplo de prompt pra esse tipo de comparação:

> Redesenhe a página inicial sem trocar a marca, os textos ou os preços. Mantenha o orçamento e o link do WhatsApp funcionando. A pessoa precisa conseguir escolher e remover serviços tanto no celular quanto usando só o teclado.

### Tire um serviço do orçamento

Selecione dois serviços. Agora desmarque o primeiro. O total voltou ao valor do segundo? Abra a prévia da mensagem do WhatsApp, sem enviar. Se ainda aparecerem dois serviços, o preço na tela pode até estar certo, mas o pedido que chega pra mim está errado.

É o tipo de erro que não aparece no print da página inicial.

### Confira as duas larguras e guarde o mouse

- **390 px de largura:** abra o menu, vá até o orçamento e role até o último item. Veja se o botão fixo cobre algum preço ou impede que você toque na última opção.
- **1.440 px de largura:** compare títulos, colunas e espaços. Um jeito de pegar problemas de [layout responsivo](/css-container-queries-como-usar-responsivo/) é trocar um nome curto por “Manutenção e hospedagem do site” e ver se o preço continua legível.
- **Só com o teclado:** use Tab pra chegar às opções, Espaço pra marcar e Shift + Tab pra voltar. Confira se dá pra enxergar qual item está em foco o tempo todo.

Anote o que quebrou em cada versão e quantos ajustes foram necessários. Depois, [revise o código gerado pela IA](/vibe-coding-riscos-ia-programacao/). Se as duas versões passarem pelo mesmo caminho sem erro, aí sim eu ficaria com a que achei mais bonita.
