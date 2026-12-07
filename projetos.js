// Projetos de trabalho e pessoais. Cada item vira um cartão que abre um painel na mesma tela.
// Fatos tirados dos estudos de caso públicos: https://github.com/Taveshu19/portfolio
window.PERFIL = {
  nome: "Gustavo",
  frase: "Eu construo coisas com IA.",
  contato: {
    linkedin: "https://www.linkedin.com/in/gustavo-oliveira-5b0a28321/",
    github: "https://github.com/Taveshu19",
    email: "gustavossouza0109@gmail.com"
  }
};
window.PROJETOS = [
  { slug: "notas-fiscais", cat: "Trabalho", titulo: "Plataforma de notas fiscais", status: "em produção",
    resumo: "Leva a nota do e-mail do fornecedor até a escrituração, sem digitar nada à mão.",
    problema: "As notas chegavam por e-mail. Alguém abria cada PDF, digitava número, fornecedor, valor e vencimento numa planilha e tinha de lembrar o que já tinha ido para pagamento. Notas esquecidas até vencer, boleto lançado duas vezes e ninguém sabendo quem mexeu em quê.",
    como: ["O fornecedor manda o e-mail e um fluxo do Power Automate salva os anexos numa pasta do SharePoint.", "O painel percebe o arquivo novo, o Gemini lê a nota e os campos já vêm preenchidos.", "A equipe só confere e envia; a nota aparece sozinha na Monday.com para aprovação, com os arquivos anexados.", "Depois entraram aprovação em etapas própria, contratos, compras, escrituração e auditoria."],
    decisoes: ["Banco com Postgres, tempo real, armazenamento e login no Supabase; a integração com a Monday roda como função disparada por gatilho do banco.", "Cada área da empresa tem banco, site e fluxo próprios, em vez de um sistema único para todos."],
    resultado: ["No ar desde julho de 2026, usado todos os dias pela equipe de contas a pagar.", "Mais de 800 documentos lançados; a mesma solução foi levada para mais duas áreas da empresa.", "Há uma demonstração pública com nomes e dados fictícios, e 15 documentos técnicos no GitHub."],
    stack: ["Supabase", "Postgres", "Power Automate", "SharePoint", "Monday.com", "Gemini", "Claude", "Netlify"],
    demo: "https://taveshu19.github.io/plataforma-notas-fiscais/",
    links: [["Código e documentação", "https://github.com/Taveshu19/plataforma-notas-fiscais"], ["Demonstração ao vivo", "https://taveshu19.github.io/plataforma-notas-fiscais/"], ["Estudo de caso", "https://github.com/Taveshu19/portfolio/blob/main/casos/01-plataforma-notas-fiscais.md"]] },

  { slug: "leitura-ia", cat: "Trabalho", titulo: "Leitura de notas com IA", status: "em produção",
    resumo: "O Gemini lê o PDF e o sistema confere se ele leu certo, antes de a nota seguir.",
    problema: "Colocar a IA para ler foi a parte fácil. O difícil é saber quando dá para confiar no que ela leu, porque ela erra com confiança.",
    como: ["O painel envia o PDF a uma função no Supabase, que só aceita quem está logado e é quem chama o modelo (a chave da API nunca fica na página).", "A resposta vem num formato fixo (JSON Schema): tipo de documento, natureza e forma de pagamento só aceitam valores da lista, e o que não existe volta vazio.", "Se o primeiro modelo falha, um segundo assume; erros passageiros têm nova tentativa, e a chamada usa só provedores que não guardam nem treinam com os documentos."],
    decisoes: ["O painel confere a leitura: dígito verificador do CNPJ, se número e valor aparecem no texto do PDF, se o valor bate com a linha digitável do boleto e quais campos o modelo disse não ter certeza.", "Qualquer problema vira um aviso na linha, para a pessoa decidir."],
    resultado: ["Gemini é o leitor principal dos PDFs desde outubro de 2026.", "Trocar de modelo é mudar uma configuração."],
    stack: ["Gemini", "OpenRouter", "JSON Schema", "Supabase Edge Functions"],
    links: [["Estudo de caso", "https://github.com/Taveshu19/portfolio/blob/main/casos/02-leitura-de-documentos-com-llm.md"]] },

  { slug: "assistente", cat: "Trabalho", titulo: "Assistente de IA que consulta o banco", status: "em produção",
    resumo: "O Claude dentro do painel responde dúvidas da equipe, só lendo, e propõe correções que uma pessoa confirma.",
    problema: "Toda dúvida sobre uma nota chegava ao Gustavo: \"o que aconteceu com a nota 1234?\", \"fui eu que excluí?\". Para responder era preciso abrir o banco e vasculhar o histórico.",
    como: ["A pessoa pergunta em português e o assistente responde em português simples, dizendo de onde tirou cada informação.", "É um agente com ferramentas, que dá até 10 passos: rastrear uma nota (linha do tempo), consultar o banco (só leitura, com limite de tempo e linhas), consultar a Monday e propor uma mudança."],
    decisoes: ["As travas estão no banco, não no prompt: as consultas rodam com um usuário do Postgres que só pode ler.", "Para corrigir algo, o assistente só propõe. O sistema ensaia a mudança e desfaz, mostra o antes e o depois, e só executa com a confirmação de uma pessoa. A proposta vence em 15 minutos e não roda duas vezes."],
    resultado: ["Uma investigação que exigia abrir o banco virou uma pergunta no painel.", "Toda mudança confirmada guarda o estado anterior, então dá para desfazer."],
    stack: ["Claude", "Function calling", "Supabase", "Postgres (RLS)", "Monday API"],
    links: [["Estudo de caso", "https://github.com/Taveshu19/portfolio/blob/main/casos/03-assistente-de-ia-com-acesso-ao-banco.md"]] },

  { slug: "totvs", cat: "Trabalho", titulo: "Integração com o ERP TOTVS Datasul", status: "em piloto",
    resumo: "Gera o pedido de compra a partir da nota aprovada, em vez de digitar no ERP.",
    problema: "Depois de aprovada na Monday, cada nota ainda virava um pedido de compra digitado à mão no ERP.",
    como: ["Antes de construir, o histórico foi medido: 3.234 notas, 2.825 com pedido digitado à mão; 23% (faturas, CT-e e remessas) não têm nenhuma decisão humana; 99,3% dos CNPJs já existem no cadastro do ERP.", "O sistema pega as notas aprovadas, acha o fornecedor pelo CNPJ, sugere o item pelo que já foi escolhido antes e gera o arquivo de importação no layout exato que o ERP exige.", "O número do pedido é reservado no banco antes de liberar o arquivo, para dois lotes nunca usarem o mesmo."],
    decisoes: ["Uma estimativa de \"95% da digitação eliminada\" foi retirada por não ter medição por trás.", "Para o passo dentro do ERP, a recomendação foi aceitar \"um clique por dia para o lote\", em vez de um robô de interface."],
    resultado: ["A geração funciona em ambiente de teste e o projeto está em piloto.", "Ainda não está em produção: depende de liberações de acesso e infraestrutura fora do controle do projeto."],
    stack: ["TOTVS Datasul", "Supabase", "Monday", "Arquivos de importação"],
    links: [["Estudo de caso", "https://github.com/Taveshu19/portfolio/blob/main/casos/04-integracao-com-erp.md"]] },

  { slug: "medicao", cat: "Pessoal", titulo: "Plataforma de Medição de Empreiteiros", status: "protótipo, em pausa",
    resumo: "Contrato, medição, aprovação, nota e histórico no mesmo lugar, para construtoras e empreiteiros.",
    problema: "Todo mês cada empreiteiro manda a medição de um jeito e a engenharia acaba montando a planilha por ele.",
    como: ["O empreiteiro lança a medição pelo celular, a engenharia aprova no computador e a nota só é liberada depois da aprovação final.", "Várias construtoras no mesmo sistema, com os dados separados pelo próprio banco (Row Level Security)."],
    decisoes: ["Saldo e mudança de status são calculados no banco, não na tela, porque o celular do empreiteiro não é confiável.", "O saldo é sempre calculado, nunca guardado, e conta o que ainda está em análise, para ninguém medir a mesma coisa duas vezes."],
    resultado: ["Código aberto, com 31 migrações de banco, testes com Vitest e Playwright e demonstração publicada.", "É um projeto pessoal feito com o Pedro, que trabalha com obras."],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Vitest", "Playwright"],
    links: [["Código", "https://github.com/Taveshu19/plataforma-medicao"], ["Estudo de caso", "https://github.com/Taveshu19/portfolio/blob/main/casos/06-plataforma-de-medicao.md"]] },

  { slug: "agentes", cat: "Método", titulo: "Como eu desenvolvo com agentes de IA", status: "método",
    resumo: "Vários agentes de código em paralelo, cada um com tarefa, contexto e regras.",
    problema: "Usar a IA como chat não escala para projetos reais: cada conversa começa do zero e um agente pode desfazer o trabalho do outro.",
    como: ["Claude Code, Codex, Antigravity, OpenCode e Hermes coordenados pelo Orca, cada um numa cópia própria do repositório (git worktree).", "O modelo é escolhido pelo tipo de tarefa: os mais fortes para banco, regra de negócio e integração; os mais rápidos para telas e testes sobre uma regra já pronta."],
    decisoes: ["Quem implementa não revisa: um agente escreve a partir da especificação e outro, de outro fornecedor, revisa.", "Só um agente escreve por vez em cada repositório, e o Gustavo confere antes de juntar.", "Cada projeto tem arquivos de instruções versionados (CLAUDE.md e AGENTS.md) com o porquê das decisões que não são óbvias."],
    resultado: ["Foi assim que os projetos deste portfólio foram feitos por uma pessoa só, em poucos meses.", "As pendências ficam em Markdown no Obsidian e espelhadas no Linear por um script próprio."],
    stack: ["Claude Code", "Codex", "Antigravity", "MCP", "Obsidian", "Linear", "Git worktree"],
    links: [["Estudo de caso", "https://github.com/Taveshu19/portfolio/blob/main/casos/05-desenvolvimento-com-agentes.md"]] },

  { slug: "fabrica-videos", cat: "Pessoal", titulo: "Fábrica automática de vídeos curtos", status: "no ar",
    resumo: "Escolhe uma história real, escreve, narra, anima, renderiza e agenda a postagem sozinha, todo dia.",
    problema: "Manter canais de vídeo curto exige produzir todo dia. O objetivo foi automatizar o ciclo inteiro, com histórias reais conferidas, para testar se um canal assim se sustenta.",
    como: ["Uma tarefa agendada do Windows roda ao ligar o PC: um radar mede, no YouTube, se um formato está em alta (idade e mediana de views dos canais), e o Claude produz os vídeos do dia.", "Cada vídeo: história real com fontes, roteiro, voz sintetizada, legenda palavra por palavra, cenários 3D gerados por IA e palitos animados em Remotion.", "Um serviço de API agenda a postagem em YouTube e Instagram (o TikTok está sendo conectado), marcando conteúdo gerado por IA."],
    decisoes: ["Cada número e data do roteiro precisa ter fonte; se as fontes divergem, o número sai.", "Uma marca nova só entra depois de medir a demanda, uma de cada vez."],
    resultado: ["Duas marcas ligadas (History Gone Wrong e Bible Stories Animated), com contas, horários e relatório diário.", "Projeto em fase de teste: a monetização depende de atingir os mínimos de cada rede, ainda não alcançados."],
    stack: ["Remotion", "Python", "edge-tts", "Higgsfield", "Claude", "Upload-Post"],
    links: [] }
];
