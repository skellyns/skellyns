# Card de divulgação · Xeque Mate Podcast · "Assista no YouTube"

Figma: https://www.figma.com/design/vhKLJ0mF7rUMgLvLa5JhJU (página "Cards · Assista no YouTube")

## Objetivo
Card 16:9 que chama o público para o canal do YouTube do programa. Uma mensagem só: **assista no YouTube**.

## Formatos (todos 16:9, o mesmo layout em escala)
| Frame | Tamanho | Fator | O que muda |
|---|---|---|---|
| 1080p (HD) | 1920 × 1080 | 1,000 (mestre) | completo |
| 720p (HD) | 1280 × 720 | 0,667 | completo |
| 480p (SD) | 854 × 480 | 0,444 | completo |
| 360p (SD) | 640 × 360 | 0,333 | sem rodapé |
| 240p (SD) | 426 × 240 | 0,222 | só logo, título, botão e player |

Exportação já configurada em cada frame: PNG 1× e PNG 2× (o 1080p em 2× sai em 3840 × 2160).

## Marca (fonte: `materiais-matias-marinho`, GUIA-DE-MARCA.md)
- Cores: marinho `#141F36` (fundo), amarelo `#FDC300`, claro `#EDEDED`, mais a barra do programa XM (Checkmate) `#2D5BE3`.
- Logo: PNG oficial **01** (horizontal, coroa amarela e texto branco), sem alteração.
- Marca d'água: PNG oficial **21** (coroa branca) a 7%, só dentro do player.
- Título em **Quicksilver** (a fonte da logo; só tem maiúsculas sem acento, por isso o título não tem acento).
  Os demais textos em **Nolan Next** (ExtraBold e Medium).
  O Figma não tem essas fontes, então os textos entram como **vetores** gerados pelos arquivos oficiais
  (`gerar_textos.py`). Para mudar um texto, edite o script, gere o SVG e substitua o vetor.

## Grade (mestre 1920 × 1080)
- Margem de 96 px em todos os lados. Espaçamentos em múltiplos de 8. Um raio de canto só: 16 px.
- Logo 01 no canto superior esquerdo (96, 96), 195 × 80 px.
- Coluna de texto em x = 96, centralizada no espaço abaixo da logo:
  1. Rótulo amarelo, 28 px, espaçado: `PODCAST · NO YOUTUBE`
  2. Título branco, 120 px, 3 linhas: `ASSISTA NO / NOSSO CANAL / DO YOUTUBE`
  3. Apoio, 40 px, claro a 80%: `O programa de Matias Marinho, / com episódios completos.`
  4. Botão amarelo (play marinho + `Assista agora`, 40 px) e, ao lado, o rodapé de 28 px, claro a 60%: `Inscreva-se e ative o sininho`
- Player à direita (1056 a 1824, 768 × 432): vidro claro a 6%, coroa d'água, botão play amarelo e barra de progresso.
- Barra do programa colada no pé, de ponta a ponta, 12 px.
- Tamanhos de texto: 120 / 40 / 28 (3 tamanhos; o rótulo de 28 px é o mesmo do rodapé).

## Revisão (designer-supervisor-redexm)
STATUS: APROVADO (2ª rodada)
- Medidas: logo 195 × 80 (faixa 56 a 80; teto 307) · margem mínima 96 (exigida 96) · menor fonte 28 (mínimo 24 no rodapé) · raios: 16.
- Contraste: título branco 16:1 · apoio 9:1 · rodapé 5,6:1 · botão marinho sobre amarelo 10:1.
- Variações de logo testadas no canto (fundo marinho, luminância ≈ 0,014):

| Arquivo | Contraste | Cabe | Legibilidade do nome | Resultado |
|---|---|---|---|---|
| 01 coroa amarela + texto branco | 16:1 / 10:1 | sim | XEQUE MATE ≈ 21 px | **escolhida** |
| 19 branca | 16:1 | sim | ≈ 21 px | aprovada (reserva) |
| 16 cinza claro | ≈ 13:1 | sim | ≈ 21 px | aprovada |
| 13 amarela | 10:1 | sim | ≈ 21 px | aprovada |
| 10 marinho / 07 preta | ≈ 1:1 | sim | ilegível | reprovada |
| 04 fundo claro | traz placa clara | sim | ok | reprovada (placa) |
| 02 vertical | ok | sim | nome < 14 px em 80 px | reprovada |

- 1ª rodada reprovada e corrigida: logo gigante no centro (agora 80 px no canto), fonte fora do repositório
  (agora Quicksilver + Nolan Next), 5 tamanhos de texto (agora 3), raios misturados (agora 16), espaçamentos
  fora da grade de 8, falta da barra do programa.

## Pendências
- Arroba/URL do canal: não está no repositório. O card fica sem até o dono informar.
- Os tamanhos 480p, 360p e 240p são escala do mestre, então ficam abaixo dos mínimos em px da tabela
  (é próprio do formato). Por isso os textos secundários somem no 360p e no 240p.
