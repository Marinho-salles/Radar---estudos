// Banco de dados inicial com os 3 concursos pré-carregados (Cesgranrio, FGV e Cebraspe)
const INITIAL_EXAMS = [
  {
    id: 'bb-cesgranrio',
    titulo: 'Banco do Brasil — Escriturário',
    cargo: 'Agente Comercial',
    banca: 'Cesgranrio',
    formatoQuestao: 'ME',
    provasAnalisadasTexto: 'Últimas 6 provas oficiais • 420 questões mapeadas',
    destaque8020: '4 tópicos concentram 71% das questões desta banca',
    topicos: [
      { id: 'bb-t1', disciplina: 'Conhecimentos Bancários', nome: 'Sistema Financeiro Nacional (SFN), CMN, BACEN e Copom', incidencia: 24, prioridade: 'Alta' },
      { id: 'bb-t2', disciplina: 'Conhecimentos Bancários', nome: 'Produtos Bancários, Garantias, PIX e Open Finance', incidencia: 19, prioridade: 'Alta' },
      { id: 'bb-t3', disciplina: 'Vendas e Negociação', nome: 'Técnicas de Vendas, Gatilhos Mentais e Experiência do Cliente', incidencia: 16, prioridade: 'Alta' },
      { id: 'bb-t4', disciplina: 'Vendas e Negociação', nome: 'Código de Defesa do Consumidor (CDC) e Resolução CMN 4.949', incidencia: 12, prioridade: 'Alta' },
      { id: 'bb-t5', disciplina: 'Conhecimentos Bancários', nome: 'Prevenção à Lavagem de Dinheiro (Lei nº 9.613/1998 e COAF)', incidencia: 11, prioridade: 'Média' },
      { id: 'bb-t6', disciplina: 'Língua Portuguesa', nome: 'Compreensão de Texto, Coesão e Coerência Textual', incidencia: 10, prioridade: 'Média' },
      { id: 'bb-t7', disciplina: 'Língua Portuguesa', nome: 'Concordância Verbal/Nominal e Regência com Crase', incidencia: 8, prioridade: 'Baixa' }
    ],
    questoes: [
      {
        id: 'bb-q1',
        ano: '2023',
        orgao: 'Banco do Brasil',
        banca: 'Cesgranrio',
        disciplina: 'Conhecimentos Bancários',
        assunto: 'Sistema Financeiro Nacional (SFN)',
        enunciado: 'No âmbito do Sistema Financeiro Nacional (SFN), o órgão normativo máximo responsável por formular a política da moeda e do crédito é o(a):',
        alternativas: [
          'A) Banco Central do Brasil (BACEN).',
          'B) Conselho Monetário Nacional (CMN).',
          'C) Comissão de Valores Mobiliários (CVM).',
          'D) Banco do Brasil S.A. (BB).',
          'E) Comitê de Política Monetária (Copom).'
        ],
        correta: 1,
        pegadinhaBanca: 'A Cesgranrio troca "Órgão Normativo" (CMN) por "Entidade Supervisora" (BACEN). O CMN não executa operações; apenas normatiza.',
        comentarioIA: '• B (Correta): O CMN é o órgão máximo e exclusivamente normativo do SFN (Lei nº 4.595/64).\n• A: BACEN é supervisor/executor.\n• C: CVM fiscaliza o mercado de capitais.'
      },
      {
        id: 'bb-q2',
        ano: '2023',
        orgao: 'Banco do Brasil',
        banca: 'Cesgranrio',
        disciplina: 'Vendas e Negociação',
        assunto: 'Código de Defesa do Consumidor (CDC)',
        enunciado: 'Um cliente contratou um pacote bancário via aplicativo, fora da agência física. Segundo o CDC, o direito de arrependimento pode ser exercido no prazo de:',
        alternativas: [
          'A) 5 dias úteis.',
          'B) 7 dias corridos, a contar da assinatura ou recebimento.',
          'C) 10 dias corridos, mediante multa de 2%.',
          'D) 15 dias úteis.',
          'E) 30 dias corridos.'
        ],
        correta: 1,
        pegadinhaBanca: 'O art. 49 do CDC garante 7 DIAS CORRIDOS sem ônus para contratações fora do estabelecimento comercial (app, internet, telefone).',
        comentarioIA: '• B (Correta): Literalidade do art. 49 do CDC, com devolução imediata e monetariamente atualizada dos valores pagos.'
      },
      {
        id: 'bb-q3',
        ano: '2023',
        orgao: 'Caixa Econômica Federal',
        banca: 'Cesgranrio',
        disciplina: 'Língua Portuguesa',
        assunto: 'Concordância Verbal',
        enunciado: 'Assinale a frase em que a concordância verbal está em plena conformidade com a norma-padrão:',
        alternativas: [
          'A) Fazem dois anos que o banco digitalizou os contratos.',
          'B) Haviam muitas propostas aguardando análise.',
          'C) Deve existir soluções mais ágeis para o atendimento.',
          'D) Alugam-se salas comerciais próximas à nova agência.',
          'E) Mais de um gerente assinaram o termo.'
        ],
        correta: 3,
        pegadinhaBanca: 'Verbo transitivo direto + "SE" (partícula apassivadora) concorda com o sujeito paciente no plural ("Salas são alugadas").',
        comentarioIA: '• D (Correta): "Salas comerciais" é sujeito paciente plural ("Alugam-se").\n• A e B: "Fazer" (tempo) e "Haver" (existir) são impessoais (singular).'
      }
    ],
    resumos: [
      {
        disciplina: 'Conhecimentos Bancários',
        titulo: 'Hierarquia do SFN: Quem Manda, Quem Fiscaliza e Quem Opera',
        incidenciaTag: '24% da Prova',
        conteudo: 'O SFN divide-se em 3 níveis: (1) Órgãos Normativos (CMN, CNSP, CNPC); (2) Entidades Supervisoras (BACEN, CVM, SUSEP, PREVIC); (3) Operadores (bancos, Caixa, corretoras).',
        maceteBanca: '"Conselho" = Normativo. Se a questão disser que o CMN fiscaliza bancos ou emite moeda, marque ERRADA (quem faz isso é o BACEN).'
      },
      {
        disciplina: 'Vendas e Negociação',
        titulo: 'Venda Casada e Princípio do Suitability',
        incidenciaTag: '16% da Prova',
        conteudo: 'É vedado condicionar a contratação de um produto à aquisição de outro (venda casada). O Suitability exige adequação do produto ao perfil de risco e objetivos do cliente.',
        maceteBanca: 'Elimine qualquer alternativa que priorize "bater metas a qualquer custo" sem analisar o perfil do cliente.'
      }
    ],
    flashcards: [
      { id: 'bb-fc1', disciplina: 'Conhecimentos Bancários', frente: 'Quem define a meta da Taxa Selic e qual o intervalo das reuniões?', verso: 'O Copom (órgão do BACEN), reunindo-se ordinariamente a cada 45 dias (8 vezes ao ano).' },
      { id: 'bb-fc2', disciplina: 'Conhecimentos Bancários', frente: 'Qual é o limite ordinário de cobertura do FGC?', verso: 'Até R$ 250.000,00 por CPF/CNPJ e instituição, com teto global de R$ 1 milhão a cada 4 anos.' },
      { id: 'bb-fc3', disciplina: 'Língua Portuguesa', frente: 'Quando o verbo "HAVER" fica obrigatoriamente no singular?', verso: 'No sentido de "existir", "ocorrer/acontecer" ou indicando tempo decorrido.' }
    ]
  },
  {
    id: 'ajaa-fgv',
    titulo: 'Analista Judiciário — Área Administrativa',
    cargo: 'TRT / TRF (Tribunais)',
    banca: 'FGV',
    formatoQuestao: 'ME',
    provasAnalisadasTexto: 'Últimas 9 provas oficiais • 630 questões mapeadas',
    destaque8020: '4 tópicos concentram 68% das questões desta banca',
    topicos: [
      { id: 'fgv-t1', disciplina: 'Direito Administrativo', nome: 'Nova Lei de Licitações e Contratos (Lei nº 14.133/2021)', incidencia: 26, prioridade: 'Alta' },
      { id: 'fgv-t2', disciplina: 'Direito Administrativo', nome: 'Improbidade Administrativa (Lei nº 8.429/92 atualizada)', incidencia: 18, prioridade: 'Alta' },
      { id: 'fgv-t3', disciplina: 'Direito Constitucional', nome: 'Direitos Fundamentais e Remédios Constitucionais', incidencia: 15, prioridade: 'Alta' },
      { id: 'fgv-t4', disciplina: 'Direito Administrativo', nome: 'Atos Administrativos: Requisitos, Atributos e Extinção', incidencia: 14, prioridade: 'Alta' },
      { id: 'fgv-t5', disciplina: 'Língua Portuguesa', nome: 'Semântica, Reescrita de Frases e Conjunções', incidencia: 10, prioridade: 'Média' }
    ],
    questoes: [
      {
        id: 'fgv-q1',
        ano: '2024',
        orgao: 'TRF da 1ª Região',
        banca: 'FGV',
        disciplina: 'Direito Administrativo',
        assunto: 'Lei nº 14.133/2021',
        enunciado: 'Um Tribunal pretende contratar diretamente um artista consagrado pela crítica especializada, por meio de empresário exclusivo. À luz da Lei nº 14.133/2021, trata-se de:',
        alternativas: [
          'A) Licitação dispensável pelo valor.',
          'B) Inexigibilidade de licitação, diante da inviabilidade de competição.',
          'C) Licitação dispensada.',
          'D) Concurso.',
          'E) Diálogo competitivo.'
        ],
        correta: 1,
        pegadinhaBanca: 'Artista consagrado = Inexigibilidade (art. 74, II — inviabilidade de competição), e não dispensa.',
        comentarioIA: '• B (Correta): Art. 74, II da Lei nº 14.133/2021 prevê inexigibilidade para artista consagrado pela crítica ou opinião pública.'
      },
      {
        id: 'fgv-q2',
        ano: '2024',
        orgao: 'TRT da 12ª Região',
        banca: 'FGV',
        disciplina: 'Direito Administrativo',
        assunto: 'Improbidade Administrativa',
        enunciado: 'João, por negligência e sem intenção de obter vantagem indevida, gerou atraso administrativo. Segundo a Lei nº 8.429/1992 atualizada pela Lei nº 14.230/2021, João:',
        alternativas: [
          'A) Praticou improbidade culposa contra princípios.',
          'B) Praticou improbidade culposa por prejuízo ao erário.',
          'C) Não praticou improbidade administrativa, pois exige-se dolo específico.',
          'D) Responderá apenas se o prejuízo superar 10 salários mínimos.',
          'E) Praticou enriquecimento ilícito presumido.'
        ],
        correta: 2,
        pegadinhaBanca: 'Pós-reforma de 2021, NÃO EXISTE MAIS improbidade administrativa culposa em nenhuma modalidade.',
        comentarioIA: '• C (Correta): A Lei nº 14.230/2021 passou a exigir dolo específico em todas as modalidades de improbidade.'
      }
    ],
    resumos: [
      {
        disciplina: 'Direito Administrativo',
        titulo: 'Lei 14.133/2021: As 5 Modalidades de Licitação',
        incidenciaTag: '26% da Prova',
        conteudo: 'Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo (extintas Tomada de Preços e Convite). O Pregão é obrigatório para bens e serviços comuns.',
        maceteBanca: 'Pregão NÃO se aplica a obras, mas se aplica a serviços comuns de engenharia!'
      }
    ],
    flashcards: [
      { id: 'fgv-fc1', disciplina: 'Direito Administrativo', frente: 'Quais são os 5 elementos do Ato Administrativo?', verso: 'Competência, Finalidade, Forma, Motivo e Objeto (CO-FI-FO-MO-OB).' },
      { id: 'fgv-fc2', disciplina: 'Direito Constitucional', frente: 'Quais ações constitucionais são gratuitas para todos os cidadãos?', verso: 'Habeas Corpus e Habeas Data (art. 5º, LXXVII, CF/88).' }
    ]
  },
  {
    id: 'pf-cebraspe',
    titulo: 'Polícia Federal — Agente de Polícia Federal',
    cargo: 'Agente (Nível Superior)',
    banca: 'Cebraspe (Certo/Errado)',
    formatoQuestao: 'CE',
    provasAnalisadasTexto: 'Últimas 5 provas oficiais • 600 itens mapeados',
    destaque8020: '4 tópicos concentram 74% dos itens desta banca',
    topicos: [
      { id: 'pf-t1', disciplina: 'Tecnologia da Informação', nome: 'Redes de Computadores, Protocolos TCP/IP e Segurança', incidencia: 25, prioridade: 'Alta' },
      { id: 'pf-t2', disciplina: 'Tecnologia da Informação', nome: 'Banco de Dados Relacionais, SQL e NoSQL', incidencia: 21, prioridade: 'Alta' },
      { id: 'pf-t3', disciplina: 'Contabilidade Geral', nome: 'Balanço Patrimonial, DRE e Estrutura Conceitual', incidencia: 16, prioridade: 'Alta' },
      { id: 'pf-t4', disciplina: 'Direito Penal e Processual', nome: 'Inquérito Policial, Cadeia de Custódia e Provas', incidencia: 12, prioridade: 'Alta' }
    ],
    questoes: [
      {
        id: 'pf-q1',
        ano: '2021',
        orgao: 'Polícia Federal',
        banca: 'Cebraspe',
        disciplina: 'Tecnologia da Informação',
        assunto: 'Segurança da Informação',
        enunciado: 'Julgue o item:\n\nNa criptografia assimétrica, para garantir a confidencialidade de uma mensagem enviada a um destinatário, o emissor deve cifrá-la usando a chave pública do próprio emissor.',
        alternativas: ['Certo', 'Errado'],
        correta: 1,
        pegadinhaBanca: 'Para CONFIDENCIALIDADE, cifra-se com a chave PÚBLICA DO DESTINATÁRIO (pois só ele tem a chave privada para abrir).',
        comentarioIA: '• ERRADO. Cifrar com a própria chave pública impediria o destinatário de decifrar a mensagem.'
      },
      {
        id: 'pf-q2',
        ano: '2021',
        orgao: 'Polícia Federal',
        banca: 'Cebraspe',
        disciplina: 'Direito Penal e Processual',
        assunto: 'Inquérito Policial',
        enunciado: 'Julgue o item:\n\nNos crimes de ação penal pública incondicionada, a autoridade policial pode instaurar o inquérito de ofício, sendo vedado o arquivamento direto dos autos pelo delegado.',
        alternativas: ['Certo', 'Errado'],
        correta: 0,
        pegadinhaBanca: 'Art. 17 do CPP: "A autoridade policial NÃO poderá mandar arquivar autos de inquérito".',
        comentarioIA: '• CERTO. O inquérito é indisponível para o delegado de polícia (art. 17 do CPP).'
      }
    ],
    resumos: [
      {
        disciplina: 'Tecnologia da Informação',
        titulo: 'SQL: Diferença entre WHERE e HAVING',
        incidenciaTag: '21% da Prova',
        conteudo: 'WHERE filtra linhas brutas ANTES do agrupamento (GROUP BY). HAVING filtra grupos consolidados com funções de agregação (COUNT, SUM, AVG) DEPOIS do GROUP BY.',
        maceteBanca: 'Memorize: Linha = WHERE | Grupo = HAVING.'
      }
    ],
    flashcards: [
      { id: 'pf-fc1', disciplina: 'Tecnologia da Informação', frente: 'Quais são os 3 pilares clássicos da Segurança da Informação (CID)?', verso: 'Confidencialidade, Integridade e Disponibilidade.' },
      { id: 'pf-fc2', disciplina: 'Contabilidade Geral', frente: 'Qual a natureza das contas de Ativo, Passivo, PL, Receitas e Despesas?', verso: 'Devedoras: Ativo e Despesas. Credoras: Passivo, PL e Receitas.' }
    ]
  }
];
