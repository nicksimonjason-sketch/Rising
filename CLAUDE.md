# Rising

Aplicativo em português para treinar comunicação e habilidades sociais, pensado para o celular. Público principal: profissional do Direito no serviço público. Responda ao dono do projeto em português do Brasil, em linguagem simples.

## Como o projeto funciona

- HTML, CSS e JavaScript puros, sem dependências e sem compilação. Mantenha assim, salvo pedido em contrário.
- `js/licoes.js`: trilhas, lições e cenas. No quiz, a primeira opção é sempre a correta; o aplicativo embaralha ao mostrar.
- `js/app.js`: telas (objeto `T`), ações (objeto `A`, ligadas por `data-a`), salvamento (`salvar`) e IA (`ia`, `ia.json`).
- O mesmo código roda em dois lugares:
  - **Artefato no Claude**: `window.claude.use` fornece `db`, `user`, `sample` (IA) e `tts` (voz). Versão completa.
  - **Site comum (GitHub Pages)**: sem IA; os dados ficam no `localStorage`.
- Enviar ao GitHub NÃO atualiza o artefato no Claude. São publicações separadas.

## Regras

- Não mude ids de lições nem nomes de campos salvos sem converter os dados antigos: há registros reais de uso.
- Todo texto vindo da IA ou do usuário passa por `esc()` antes de entrar em HTML.
- O banco não aceita `undefined` nem listas dentro de listas.
- Conteúdo jurídico precisa de fonte oficial. Nunca invente lei, súmula ou julgado.
- Não copie textos, nome ou visual do RiseGuide, que serviu só de inspiração para o formato.
- Este repositório pode ser público: nada de nomes, processos, dados internos ou chaves de API.

## Testes

Na raiz, rode `python3 -m http.server 8123` e, em outro terminal, `python3 testes/geral.py` e `python3 testes/novidades.py`. Os dois devem terminar com `erros []`. As capturas ficam em `testes/saida/`.

## Situação e pendências

Pronto: 8 trilhas e 32 lições, simulador com 10 cenas, prova oral com sorteio de ponto e critérios da Resolução CNJ 75/2009, vídeo com autoavaliação, missões com dia marcado, roteiros, revisão espaçada e diário.

1. Tornar o repositório público e ativar o GitHub Pages (branch `main`, pasta raiz). O dono já autorizou as duas coisas.
2. Conferir no celular real: botão de vídeo, ditado pelo teclado e respostas da IA. Até aqui, a IA só foi testada com respostas simuladas.
3. Sugerir treinos pelo critério com a nota mais baixa.
4. Botão para copiar diário, notas e roteiros (cópia de segurança).
5. Confirmar se a Resolução CNMP 14/2006 continua vigente.
6. Depois: login, banco e servidor de IA próprios, para a versão pública também ter simulador.
