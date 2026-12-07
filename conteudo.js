const modules = [
  [
    "Catálogo e MARC 21",
    "AACR2 e RDA orientam a descrição. MARC 21 estrutura a codificação e o intercâmbio de registros. Um registro bibliográfico pode incluir título no campo 245 e publicação no 264.",
    "Identifique em um livro título, responsabilidade, edição, local, editora e data. Separe o dado observado da regra usada e do campo que o armazena.",
    "Qual recurso estrutura a codificação de registros bibliográficos?",
    "MARC 21",
    "CDD",
    "Tabela Cutter",
    "Tesauro"
  ],
  [
    "Classificação e Cutter",
    "A CDD organiza assuntos em classes decimais. A CDU permite combinar notações para representar relações. A notação Cutter costuma distinguir autores ou entradas dentro de uma mesma classe na estante.",
    "Imagine três livros da mesma classe. Explique como o número de chamada pode ajudar a ordenar e localizar cada exemplar.",
    "Qual instrumento costuma distinguir autores na ordenação da estante?",
    "Tabela Cutter",
    "MARC 21",
    "RDA",
    "Política de aquisição"
  ],
  [
    "Indexação e tesauros",
    "Indexar é representar o conteúdo para recuperação. Um tesauro controla termos preferidos e explicita relações de equivalência, hierarquia e associação. Especificidade trata do nível de detalhe do termo e exaustividade, da amplitude dos conceitos representados.",
    "Para um artigo sobre leitura infantil digital, proponha dois descritores e justifique a granularidade.",
    "Que relação liga um descritor amplo a um mais específico?",
    "Hierarquia",
    "Equivalência",
    "Associação",
    "Autoria"
  ],
  [
    "Coleções e tipos de biblioteca",
    "Bibliotecas públicas atendem comunidades amplas, escolares apoiam o projeto pedagógico e especializadas respondem a públicos temáticos. Seleção decide o que incorporar. Aquisição efetiva a incorporação. Avaliação e desbastamento consideram uso, atualidade, condição e missão.",
    "Proponha critérios para selecionar obras infantis e decidir quando encaminhar um exemplar danificado para reparo.",
    "Qual etapa decide quais títulos incorporar?",
    "Seleção",
    "Aquisição",
    "Catalogação",
    "Circulação"
  ],
  [
    "Referência e usuários",
    "A entrevista de referência esclarece objetivo, profundidade, prazo e fontes já usadas. Estudos de usuários combinam observação, entrevistas e dados de uso. Disseminação seletiva envia novidades conforme perfis de interesse.",
    "Transforme um pedido vago sobre inclusão em três perguntas de referência e indique um critério para avaliar a fonte.",
    "Qual serviço envia novidades de acordo com interesses cadastrados?",
    "Disseminação seletiva",
    "Desbastamento",
    "Inventário",
    "Restauração"
  ],
  [
    "Automação e metadados",
    "Um sistema integrado pode reunir circulação, catálogo e aquisição. O repositório organiza e dá acesso a objetos digitais, conforme sua política. Metadados descritivos ajudam a encontrar objetos. Metadados administrativos registram condições de gestão e direitos.",
    "Esboce um registro de fotografia com título, data, responsável, direitos de acesso e formato de arquivo.",
    "Qual dado é principalmente descritivo?",
    "Título",
    "Permissão de reprodução",
    "Política de backup",
    "Checksum de integridade"
  ],
  [
    "Preservação e digitalização",
    "Preservação reúne políticas de continuidade. Conservação preventiva reduz riscos por meio de acondicionamento e controle ambiental. Restauração é intervenção especializada. Na digitalização, diferencie arquivo matriz, cópia de acesso e verificação de integridade.",
    "Crie uma rotina para preservar revistas e disponibilizar cópias sem manuseio recorrente dos originais.",
    "Qual atitude exemplifica conservação preventiva?",
    "Monitorar umidade",
    "Reconstruir páginas faltantes",
    "Indexar autores",
    "Comprar licenças"
  ],
  [
    "ABNT e normalização",
    "Associe 6023 a referências, 6024 à numeração progressiva, 6027 ao sumário, 6028 a resumos, 10520 a citações e 14724 à apresentação de trabalhos acadêmicos. Consulte o texto autorizado das normas para detalhes e edição aplicável.",
    "Em um trabalho, localize uma citação indireta e a referência correspondente. Explique por que cumprem funções diferentes.",
    "Qual número identifica a norma de citações?",
    "10520",
    "6023",
    "6027",
    "14724"
  ],
  [
    "Biblioteca escolar e competência em informação",
    "Competência em informação envolve reconhecer uma necessidade, formular busca, avaliar fontes e usar a informação com responsabilidade. A mediação de leitura cria condições para a interação entre leitores e textos. Ação cultural pode envolver produção e participação da comunidade.",
    "Planeje uma atividade em que alunos comparem duas fontes e relatem como verificaram autoria e evidência.",
    "Qual ação avalia a confiabilidade de uma fonte?",
    "Conferir autoria e evidências",
    "Contar apenas curtidas",
    "Aceitar o primeiro resultado",
    "Escolher só pelo título"
  ],
  [
    "Gestão, ética e legislação profissional",
    "Um indicador relaciona uma medida a uma finalidade. Empréstimos por usuário ativo medem intensidade de uso. Para leitura dirigida, o Anexo II lista as leis 4.084/1962, 9.674/1998, 12.244/2010, 10.753/2003, 13.696/2018 e 9.610/1998, além do código de ética do CFB. Consulte as versões oficiais consolidadas.",
    "Compare dois indicadores de uma biblioteca e escreva uma hipótese que precisaria ser confirmada antes de alterar o serviço.",
    "Qual indicador mede intensidade de empréstimo entre usuários ativos?",
    "Empréstimos ÷ usuários ativos",
    "Total de estantes",
    "Ano do acervo mais antigo",
    "Número de salas"
  ],
  [
    "Português e redação oficial",
    "Na interpretação, procure a evidência textual e a função dos conectivos. Entretanto introduz contraste. Portanto sinaliza conclusão. Revise concordância, regência, crase, pontuação e colocação pronominal. Para redação oficial, estude o padrão ofício e pratique clareza e impessoalidade.",
    "Reescreva um aviso de biblioteca com linguagem direta. Identifique as relações de sentido entre as orações.",
    "Qual conector expressa conclusão?",
    "Portanto",
    "Entretanto",
    "Embora",
    "Ao passo que"
  ],
  [
    "Matemática e raciocínio lógico",
    "Aumentos sucessivos multiplicam fatores. Em lógica, negar uma conjunção exige disjunção das negações. Na estatística, a mediana depende da posição dos valores ordenados. Revise também geometria, funções e probabilidade no roteiro oficial.",
    "Calcule o resultado de reduzir 200 em 10% e depois aumentar o resultado em 10%. Compare com 200.",
    "Quanto vale 200 após queda de 10% e alta de 10%?",
    "198",
    "200",
    "202",
    "220"
  ],
  [
    "Legislação e serviço público",
    "Organize a leitura oficial em Constituição federal e estadual, Lei Orgânica e Estatuto de Lutécia, reserva de vagas, improbidade, LAI, LGPD, inclusão e crimes contra a administração. Diferencie publicidade administrativa de exposição de dados pessoais. Use os dispositivos originais para responder casos.",
    "Monte uma tabela com diploma, assunto e artigos do Anexo II. Use casos breves para recuperar de memória qual diploma procurar.",
    "Qual diploma trata especificamente do acesso a informações públicas?",
    "LAI",
    "Código Civil",
    "Código Eleitoral",
    "Lei do Livro"
  ],
  [
    "Atualidades e Lutécia",
    "Cubra o recorte de quatro anos anteriores à publicação do edital. Inclua fatos locais, estaduais, nacionais e internacionais. Para Lutécia, levante história, geografia, economia e símbolos em fontes oficiais, registrando ano e fonte de cada dado.",
    "Faça três fichas de notícias e uma ficha do município com data, fonte e relevância. Compare os anos de referência das estatísticas.",
    "Qual prática torna comparáveis dois dados populacionais?",
    "Registrar ano e metodologia",
    "Usar apenas o número maior",
    "Ignorar a fonte",
    "Misturar estimativas sem datas"
  ]
];
