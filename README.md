# Rising

Treinador diário de comunicação e habilidades sociais, em português, feito para o celular.

## O que faz

- **Hoje**: a lição do dia, a sequência da semana e a missão pendente.
- **Trilhas**: 8 trilhas e 32 lições, da eloquência à prova oral. A IA cria novas lições sob pedido.
- **Simular**: 10 cenas com interlocutor fictício, três dificuldades e avaliação ao final. Nas provas orais: sorteio de ponto do seu edital, tempo por resposta e nota de 0 a 10 pelos critérios da Resolução CNJ 75/2009.
- **Vídeo**: assista ao seu treino com uma lista do que observar. O vídeo não sai do aparelho.
- **Missão com hora marcada**: planos no formato "quando isto acontecer, eu faço aquilo".
- **Preparar**: roteiro de bolso para uma conversa real.
- **Revisão**: cartões que voltam em 1, 3, 7, 14 e 30 dias.
- **Diário**: notas dos treinos e registro de conversas reais.

## Como está organizado

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Estrutura da página |
| `css/app.css` | Aparência, com modo claro e escuro |
| `js/licoes.js` | Trilhas, lições e cenas do simulador. **Edite aqui para mudar o conteúdo.** |
| `js/app.js` | Telas, salvamento, cronômetro e IA |

É HTML, CSS e JavaScript puros: não há nada para instalar ou compilar.

## Como abrir

- **No Claude**: versão completa, com IA, leitura em voz alta e salvamento na conta.
- **Versão pública**: https://nicksimonjason-sketch.github.io/Rising/ (sem IA; os dados ficam só no navegador de cada pessoa).
- **No computador**: rode `python3 -m http.server` na pasta e abra `http://localhost:8000`. Lições, quiz, cronômetro, autoavaliação, revisão e diário funcionam. A IA não, e os dados ficam só naquele navegador.

## Para criar uma versão independente

1. Login e banco de dados próprios (por exemplo, Supabase), no lugar de `salvar()` e `iniciar()`.
2. Um servidor pequeno para chamar a API de IA, no lugar de `ia()` e `ia.json()`. Nunca coloque a chave da API no código da página.
3. Hospedagem (por exemplo, Cloudflare Pages ou Vercel).
4. Se outras pessoas usarem: aviso de privacidade, consentimento e exclusão de dados (LGPD).

## Privacidade

Diário e treinos não são gravados neste repositório. Não inclua nomes, processos ou informações internas nas lições.
