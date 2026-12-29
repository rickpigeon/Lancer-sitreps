# Changelog

## 1.3.0

- A pontuação não se perde mais quando duas mudanças chegam juntas (por exemplo, a rodada que fecha sozinha enquanto o mestre mexe no Objetivo). Fechar de novo a mesma rodada substitui o resultado anterior em vez de somar outra vez, e voltar uma rodada no rastreador não pontua nada.
- Zonas e combatentes escondidos não aparecem mais para os jogadores no painel, na inspeção de terreno e na barra de iniciativa.
- Os botões de zona de reforço acendem também sem combate ativo.
- Mudar o tamanho do Objetivo mantém o dano já sofrido, e subir o HP depois de zerado tira a marca de destruído.
- O editor lembra que o fundo está por repintar mesmo depois de fechado, e salva o ajuste de altura.
- Se o envio da imagem do mapa falha, a cena pela metade é apagada.
- Barra de iniciativa: os cartões não ficam mais cortados, a rolagem e o foco são mantidos, e a barra só é redesenhada quando algo muda.
- O painel espera você soltar o botão do mouse antes de se atualizar, e mantém abertas as seções que você abriu.
- Efeitos de tela mais leves. Com "reduzir movimento" ligado no sistema, ficam parados.
- Ícones novos, textos pequenos maiores e com mais contraste, foco visível no teclado.

## 1.2.0 (2026-11-18)

- **Altura visual dos hexágonos**:
  - no gerador, um controle deslizante antes de criar a cena muda quanto cada nível "sobe" no desenho; a prévia e o diorama acompanham;
  - depois de criada a cena, o mesmo ajuste fica no editor de zonas e terreno, com os botões "Todo o terreno +1/−1". Depois é só clicar em "Repintar fundo".
- **Visão noturna** (efeito no painel, depois dos 20 ambientes):
  - o próprio mapa fica verde-fósforo e mais contrastado;
  - entram granulado, linhas de varredura, borda de óculos e o letreiro da visão noturna.
  - Com intensidade baixa (< 0,6), o verde fica mais suave.

## 1.1.0 (2026-11-18)

- **Efeitos de ambiente na tela** para os 20 ambientes do livro (p. 278 a 279) e mais 4 extras (chuva, neblina, cinzas, vácuo):
  - partículas: neve, chuva, areia, brasas, esporos, radiação;
  - relâmpagos, tremores de terremoto, brilho de sol, ondas de calor e falhas de tela.
  - O ambiente rolado no gerador já liga o efeito. No painel, o mestre troca o efeito e a intensidade, e cada jogador pode desligar só na própria tela. Quem usa "reduzir movimento" no sistema não recebe tremor nem relâmpago.
- **HUD de iniciativa** no topo, em estilo tático, sincronizado com o combate do sistema Lancer (ativações):
  - clique no card para ativar ou encerrar a ativação, com botão direito para centralizar no token;
  - o mestre tem Iniciar, Fim da ativação, Próxima rodada e "Iniciar com os tokens da cena";
  - pode ficar só nas cenas de sitrep, em qualquer combate ou desligado (configuração por jogador).
- **Encerrar cena e voltar** no painel (mestre): leva todos para a cena que estava ativa antes do sitrep (ou outra escolhida) e, se marcado, encerra o combate e anuncia no chat.

## 1.0.0 (2026-11-18)

- Primeira versão:
  - gerador de sitrep e mapa hexagonal com altura (25 biomas, 6 sitreps, tabelas de mundo d20);
  - zonas como desenhos ajustáveis e editor de zonas e terreno;
  - painel com pontuação e regras, inspetor de terreno e elevação automática;
  - minis estilo Retrograde e briefing com diorama.
