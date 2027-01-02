---
title: 'NatuPass'
description: 'Um passaporte digital para conhecer a natureza do Rio Grande do Norte'
date: 2026-12-30
tags: [projects]
---

O NatuPass é um aplicativo que apresenta 20 lugares naturais do Rio Grande do Norte, muitos deles pouco visitados, e guarda um carimbo de cada visita.

![Carimbos ilustrados do Pico do Cabugi, da Cachoeira do Pinga, do Lajedo de Soledade e de outros lugares, em volta da frase "Lugares naturais do Rio Grande do Norte"](/images/projects/natupass-capa.png)

## Descubra

Cada lugar tem uma página com sua história, sua natureza e como chegar. A parte "Sua primeira visita" mostra a duração, a dificuldade, a melhor época e se é preciso contratar um guia.

![Duas telas do NatuPass: o Pico do Cabugi no Explorar e as informações para a primeira visita, com duração de 4 horas, guia obrigatório e dificuldade alta](/images/projects/natupass-descobrir-pt.jpg)

## Visite

No lugar, você tira uma foto com a câmera do app e ele confere a sua localização. Se você estiver dentro da área do carimbo, a visita é carimbada com a data do dia.

![Duas telas do NatuPass: o mapa confirma que a pessoa está na Cachoeira do Pinga e, em seguida, aparece o carimbo da visita com a data](/images/projects/natupass-carimbar-pt.jpg)

## Guarde

O passaporte reúne as suas visitas em um mapa do estado e em uma coleção de carimbos. Cada lugar tem um desenho próprio.

![Duas telas do passaporte no NatuPass: o mapa do estado com 7 de 20 lugares visitados e a coleção com os 20 carimbos](/images/projects/natupass-passaporte-pt.jpg)

## Por dentro do projeto

- Funciona sem internet, porque em muitos desses lugares não há sinal. Só as fotos extras de cada lugar são baixadas.
- Não pede conta nem cadastro. As suas fotos e a sua localização ficam só no aparelho.
- A conferência da visita também é feita no aparelho: o app compara a posição do GPS com a área de cada lugar, sem servidor.
- Está em português, inglês e espanhol.
- As telas seguem as regras de acessibilidade da WCAG 2.2, e testes automáticos conferem o contraste, o tamanho dos botões e o uso com letras grandes.
- É feito em Flutter, com um só código para Android e iOS. O Android vem primeiro.

Status: primeira versão em testes, em breve na Google Play.

## Créditos das imagens

As telas mostram dados de exemplo, com uma pessoa fictícia.

- Foto do Pico do Cabugi: [GLandovsky](https://commons.wikimedia.org/wiki/File:Cabugi2.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), recortada. A imagem com essa foto segue a mesma licença.
- Foto da Cachoeira do Pinga, no retrato do passaporte: [George Vale](<https://commons.wikimedia.org/wiki/File:Portalegre_RN_-_Cachoeira_do_Pinga_(4575922249).jpg>), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), recortada.
- Mapa da Cachoeira do Pinga: © colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright).
- Contorno do estado: [MapSVG](https://mapsvg.com/maps/brazil), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
