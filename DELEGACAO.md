# Delegação de tarefas neste projeto

Regra completa, situação das contas e fila de reserva: [ORQUESTRACAO.md](../../ORQUESTRACAO.md) (`~/orca/ORQUESTRACAO.md`). Este arquivo é só o atalho. Em caso de dúvida, vale o ORQUESTRACAO.

**Meta:** qualidade máxima com o mínimo de token. Comece no degrau mais barato que resolve e suba só se falhar.

**Frentes ativas:** Antigravity e Claude Code. **Codex:** entra quando o plano pago liberar (previsto para 2026-10-15). Este arquivo é atualizado sozinho quando isso acontecer. **De fundo:** Hermes (rotinas) e JEV (segunda opinião). Grok fora.

## Escada de custo

0. **Cota já paga:** Antigravity (Gemini 3.8 Flash; Claude Sonnet/Opus 5.5).
1. Claude **Haiku 5.5**: 1/20 do preço do Sonnet.
2. Claude **Sonnet 5.5**, esforço medium.
3. Claude **Opus 5.5**, esforço medium.
4. Claude Opus 5.5, esforço máximo: só quando travou duas vezes.

## Quem faz o quê

| Tarefa | Agente e modelo |
|---|---|
| Trivial, cálculo, resumo, classificação, commit, log | Claude **Haiku 5.5** (esforço low) |
| Busca e exploração no código | Subagente **Haiku 5.5** (`Explore`) |
| Mecânico: fixture, seed, renome, extração, correção pequena | Claude **Haiku 5.5** |
| Tela, rota, CRUD, refactor com regra pronta, testes | **Antigravity + Gemini 3.8 Flash** |
| Funcionalidade média, depuração comum | **Antigravity + Claude Sonnet 5.5** |
| Banco, regra complexa, integração difícil (tarefa fechada) | **Antigravity + Claude Opus 5.5** → Claude Opus 5.5 |
| Plano, contrato, arquitetura, regra ambígua | Claude **Opus 5.5** (coordenador) |
| Revisão de diff (nunca quem implementou) | Outra família: Gemini implementou → **Antigravity + Claude Sonnet 5.5**; Claude implementou → **Antigravity + Gemini 3.8 Flash** |
| Revisão de dinheiro ou segurança | Claude **Opus 5.5**, esforço high |
| Rotina de fundo agendada ou aviso | **Hermes** |
| Segunda opinião externa | **JEV** (`jev "pergunta"`) |

O Haiku 5.5 é ótimo em tarefa fechada, mas **não** substitui o Sonnet em código complexo. O Gemini Flash não decide arquitetura, regra ambígua, segurança nem contrato financeiro.

## Regras

1. Ajuste o esforço antes de trocar de modelo: `low` em tarefa simples.
2. Um escritor por vez. Quem implementa não revisa.
3. Cota esgotada: passe ao próximo da fila, sem esperar.
4. Tarefa dada a outro agente leva: alvo, mudança, restrições, posse, aceite e como terminar.
5. Tarefas ficam em `pendencias/` (o campo `quem:` indica o agente). Trocas de agente vão no andamento do projeto, com data.
