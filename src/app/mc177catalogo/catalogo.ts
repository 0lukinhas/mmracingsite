// Catálogo de peças da página /mc177.
// Para editar um produto, altere só o texto aqui: a página monta o card e a ficha completa sozinha.

export type Categoria = 'Motor' | 'Embreagem';

export type Secao =
    | { tipo: 'lista'; titulo: string; itens: string[] }
    | { tipo: 'texto'; titulo?: string; paragrafos: string[]; destaque?: boolean }
    | { tipo: 'tabela'; titulo?: string; linhas: [string, string][] }
    | { tipo: 'resultados'; titulo: string; recorde: string; marcas: { rotulo: string; valor: string }[] };

export interface Peca {
    /** Nome curto exibido no card */
    nome: string;
    /** Título completo exibido na ficha */
    titulo: string;
    categoria: Categoria;
    imagem: string;
    /** Resumo exibido no card */
    resumo: string;
    /** Frase de abertura em destaque na ficha */
    chamada?: string;
    introducao: string[];
    secoes: Secao[];
    fechamento: string;
}

export const CATALOGO: Peca[] = [
    {
        nome: 'Bielas de Alumínio MTR',
        titulo: 'Bielas de Alumínio MTR – Honda K-Series | 1.200 cv',
        categoria: 'Motor',
        imagem: '/mc177catalogo/bielas-mtr.jpg',
        resumo: 'Bielas nacionais para Honda K-Series, com dimensões personalizáveis e indicação de até 1.200 cv.',
        chamada: 'A tecnologia utilizada no Honda recordista mundial de arrancada – 4,659 segundos a 246 km/h nos 201 metros.',
        introducao: [
            'Desenvolvidas através de anos de experiência nas pistas, as bielas de alumínio MTR são 100% fabricadas no Brasil, com rigoroso controle dimensional, alta precisão de usinagem e excelente equilíbrio de peso, contribuindo para a redução das vibrações do motor.',
            'Projetadas para motores de alta performance e aplicações de competição, com possibilidade de fabricação totalmente personalizada, conforme a necessidade de cada projeto.',
        ],
        secoes: [
            {
                tipo: 'tabela',
                titulo: 'Especificações técnicas',
                linhas: [
                    ['Material', 'Alumínio de alta resistência'],
                    ['Potência indicada', 'Até 1.200 cv'],
                    ['Peso aproximado', '495 g por biela, incluindo os parafusos, na configuração de referência'],
                    ['Variação de peso entre as bielas', '±1 g'],
                    ['Parafusos', 'MTR 3/8”'],
                    ['Diâmetro do pino do pistão', '22 mm na configuração padrão'],
                    ['Comprimento entre centros', 'Personalizável'],
                    ['Diâmetro do alojamento do virabrequim', 'Personalizável'],
                    ['Diâmetro do alojamento do pino do pistão', 'Personalizável'],
                    ['Marca', 'MTR'],
                    ['Fabricação', '100% nacional'],
                ],
            },
            {
                tipo: 'texto',
                titulo: 'Fabricação sob medida',
                destaque: true,
                paragrafos: [
                    'Disponíveis em diferentes comprimentos, diâmetros e dimensões, conforme as especificações do cliente e as necessidades de cada motor.',
                ],
            },
        ],
        fechamento: 'Tecnologia brasileira. Desenvolvida para competição. Comprovada nas pistas por um recordista mundial.',
    },
    {
        nome: 'Lockup Gen 2 Brazilian Tuners',
        titulo: 'Lockup Gen 2 – Brazilian Tuners | Controle Pneumático de Embreagem',
        categoria: 'Embreagem',
        imagem: '/mc177catalogo/lockup-gen-2.jpg',
        resumo: 'Controle pneumático por CO₂, gerenciado pela ECU, para ajustar o deslizamento da embreagem na largada.',
        introducao: [
            'Desenvolvido pela Brazilian Tuners para aplicações de alta performance, o Lockup de segunda geração permite auxiliar no controle do deslizamento da embreagem, proporcionando maior precisão no gerenciamento da transferência de torque para as rodas.',
            'Seu acionamento pneumático por CO₂, controlado eletronicamente pela ECU, possibilita ajustes estratégicos de acordo com as necessidades de cada veículo e as condições de pista.',
            'Fabricado com componentes de alta qualidade, oferece precisão, repetibilidade, confiabilidade e facilidade de ajuste.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Principais benefícios',
                itens: [
                    'Controle eletrônico do deslizamento da embreagem.',
                    'Melhor gerenciamento da tração.',
                    'Maior consistência nas largadas.',
                    'Facilidade de instalação e acerto.',
                    'Excelente repetibilidade de funcionamento.',
                    'Ideal para veículos de arrancada de alta performance.',
                ],
            },
            {
                tipo: 'lista',
                titulo: 'O kit completo acompanha',
                itens: [
                    '01 Lockup Gen 2.',
                    '01 suporte zincado com ajuste de posição para o Lockup.',
                    '01 válvula solenoide de 5 vias – 12 V.',
                    '01 suporte zincado para solenoide.',
                    '03 conexões retas de 6 mm – 1/8” BSP.',
                    '02 conexões de 90° de 6 mm – 1/8” BSP.',
                    '02 silenciadores pneumáticos.',
                    '02 parafusos M4 em inox para fixação do solenoide.',
                    '01 parafuso de ajuste com porca em inox.',
                    '02 metros de mangueira PU de 6 mm.',
                    '01 batente para o garfo do rolamento da embreagem.',
                ],
            },
            {
                tipo: 'texto',
                titulo: 'Suporte técnico especializado',
                destaque: true,
                paragrafos: [
                    'Acompanha suporte telefônico e remoto para instalação, configuração eletrônica, ajustes e acerto do equipamento.',
                ],
            },
            {
                tipo: 'tabela',
                linhas: [
                    ['Marca', 'Brazilian Tuners'],
                    ['Modelo', 'Lockup Generation 2'],
                    ['Acionamento', 'Pneumático por CO₂'],
                    ['Gerenciamento', 'Eletrônico via ECU'],
                ],
            },
        ],
        fechamento: 'Mais controle, mais precisão e mais consistência para extrair o máximo desempenho nas pistas.',
    },
    {
        nome: 'Embreagem Centrífuga Ceramic Power',
        titulo: 'Embreagem Centrífuga Ceramic Power – Alta Performance',
        categoria: 'Embreagem',
        imagem: '/mc177catalogo/embreagem-ceramic-power.jpg',
        resumo: 'Embreagem com acionamento centrífugo ajustável usada na passada de 1,151 s nos 60 pés do Civic 177.',
        chamada: 'A embreagem utilizada no Honda recordista mundial FWD All Motor, com impressionantes 1,151 segundos nos 60 pés e 4,659 segundos a 246 km/h nos 201 metros.',
        introducao: [
            'Desenvolvida especialmente para veículos de competição, a embreagem centrífuga Ceramic Power oferece precisão no controle da transferência de torque, permitindo um gerenciamento eficiente da tração e do deslizamento da embreagem durante a largada.',
            'Seu sistema centrífugo possibilita o ajuste progressivo da pressão sobre os discos conforme a rotação do motor, permitindo adequar o funcionamento da embreagem à potência, ao torque e às condições de aderência da pista.',
            'Com um sistema de fácil ajuste, permite alterações na carga inicial e nos contrapesos centrífugos, proporcionando maior controle, repetibilidade e consistência nas largadas.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Principais características e benefícios',
                itens: [
                    'Sistema de acionamento centrífugo ajustável.',
                    'Regulagem de carga inicial e contrapesos.',
                    'Controle progressivo do deslizamento da embreagem.',
                    'Diversas opções de compostos de discos.',
                    'Configurações personalizadas conforme a potência e o torque do motor.',
                    'Possibilidade de acerto para diferentes condições de pista.',
                    'Facilidade de regulagem e manutenção.',
                    'Alta precisão e repetibilidade nas largadas.',
                    'Desenvolvida para aplicações de alta performance.',
                    'Tecnologia 100% brasileira.',
                ],
            },
            {
                tipo: 'texto',
                titulo: 'Configurações personalizadas',
                destaque: true,
                paragrafos: [
                    'Disponível com diferentes configurações e compostos de discos, permitindo adequar o conjunto às características de cada motor, transmissão, peso do veículo e modalidade de competição.',
                ],
            },
            {
                tipo: 'resultados',
                titulo: 'Resultados comprovados nas pistas',
                recorde: 'Recorde mundial FWD All Motor',
                marcas: [
                    { rotulo: '60 pés', valor: '1,151 s' },
                    { rotulo: '100 metros', valor: '3,051 s' },
                    { rotulo: '201 metros', valor: '4,659 s' },
                    { rotulo: 'Velocidade final', valor: '246 km/h' },
                ],
            },
        ],
        fechamento: 'Ceramic Power – Tecnologia brasileira, precisão nas largadas e desempenho comprovado por recordes mundiais.',
    },
    {
        nome: 'Kit Junta de Cabeçote COMPE',
        titulo: 'Kit Junta de Cabeçote COMPE em Cobre + O-Rings de Inox – Alta Performance para Honda K-Series',
        categoria: 'Motor',
        imagem: '/mc177catalogo/junta-compe.jpg',
        resumo: 'Junta em cobre e anéis de vedação em inox para motores Honda K-Series de competição.',
        introducao: [
            'Desenvolvido para motores de alta performance e competição, o conjunto de junta de cabeçote em cobre com anéis de vedação em aço inoxidável proporciona excelente resistência térmica e mecânica, auxiliando na vedação das câmaras de combustão em motores submetidos a altas pressões.',
            'Ideal para motores aspirados, turboalimentados e aplicações de competição que utilizam metanol, etanol ou nitrometano.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Principais características e benefícios',
                itens: [
                    'Junta de cabeçote fabricada em cobre.',
                    'Anéis de vedação (O-Rings) em aço inoxidável.',
                    'Alta resistência às temperaturas e pressões de combustão.',
                    'Excelente capacidade de vedação.',
                    'Disponível em diversas espessuras de junta e alturas de anéis.',
                    'Possibilidade de fabricação em diferentes diâmetros e medidas, conforme o projeto.',
                    'Permite adequar a taxa de compressão através da escolha da espessura da junta.',
                    'Conjunto reutilizável após manutenção do motor, desde que inspecionado e devidamente recondicionado, quando necessário.',
                    'Indicado para motores de alta performance e arrancada.',
                ],
            },
            {
                tipo: 'lista',
                titulo: 'O kit acompanha',
                itens: ['01 junta de cabeçote em cobre.', '04 anéis de vedação em aço inoxidável.'],
            },
            {
                tipo: 'texto',
                destaque: true,
                paragrafos: ['Disponível sob medida, conforme as necessidades de cada motor.'],
            },
        ],
        fechamento: 'Máxima vedação, resistência e economia nas manutenções de motores de competição.',
    },
    {
        nome: 'Pinos de Pistão TP1 MTR DLC',
        titulo: 'Jogo de Pinos de Pistão TP1 MTR 22 x 63 mm – DLC',
        categoria: 'Motor',
        imagem: '/mc177catalogo/pinos-tp1.jpg',
        resumo: 'Jogo de quatro pinos com revestimento DLC para reduzir atrito e desgaste em motores de competição.',
        chamada: 'Os mesmos pinos de pistão utilizados no Honda recordista mundial FWD All Motor, que percorreu os 201 metros em 4,659 segundos a 246 km/h.',
        introducao: [
            'Desenvolvidos para motores de alta performance e competição 1200hp os pinos de pistão MTR possuem tratamento superficial DLC (Diamond-Like Carbon), tecnologia que proporciona baixo coeficiente de atrito, elevada dureza superficial e maior resistência ao desgaste.',
            'Projetados para suportar condições extremas de funcionamento, são indicados para motores submetidos a elevadas pressões de combustão e cargas mecânicas.',
        ],
        secoes: [
            {
                tipo: 'tabela',
                titulo: 'Especificações técnicas',
                linhas: [
                    ['Marca', 'MTR Performance Parts'],
                    ['Diâmetro externo', '22 mm'],
                    ['Comprimento', '63 mm'],
                    ['Tratamento superficial', 'DLC (Diamond-Like Carbon)'],
                    ['Quantidade', '4 pinos de pistão'],
                    ['Aplicação', 'Motores de alta performance e competição'],
                ],
            },
            {
                tipo: 'lista',
                titulo: 'Principais benefícios',
                itens: [
                    'Redução do atrito entre o pino, o pistão e a biela.',
                    'Elevada resistência ao desgaste.',
                    'Maior dureza superficial.',
                    'Excelente acabamento e precisão dimensional.',
                    'Maior proteção contra engripamento.',
                    'Indicados para motores aspirados, turboalimentados e aplicações com nitrometano.',
                ],
            },
            {
                tipo: 'texto',
                destaque: true,
                paragrafos: ['Tecnologia comprovada nas pistas pelo Honda aspirado de tração dianteira mais rápido do mundo.'],
            },
        ],
        fechamento: 'MTR Performance Parts – Qualidade, resistência e desempenho de nível mundial.',
    },
    {
        nome: 'Virabrequim Billet SAE 4340',
        titulo: 'Virabrequim Billet Aço 4340 – Honda K-Series | Alta Performance',
        categoria: 'Motor',
        imagem: '/mc177catalogo/virabrequim-4340.jpg',
        resumo: 'Virabrequim para Honda K-Series usinado em aço maciço, com curso e diâmetro dos moentes configuráveis.',
        introducao: [
            'Desenvolvido para motores de alta performance e competição, o virabrequim Billet é usinado a partir de um bloco maciço de aço 4340, submetido a tratamento térmico de alta resistência, proporcionando excelentes propriedades mecânicas, resistência à torção e à fadiga.',
            'Seu design aerodinâmico, com contrapesos de perfil otimizado, contribui para a redução do arrasto provocado pelo óleo no interior do motor.',
            'Projetado para aplicações extremas, com fabricação personalizada conforme as necessidades de cada projeto.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Especificações técnicas e características',
                itens: [
                    'Material: aço especial SAE 4340 Billet.',
                    'Tratamento térmico de alta resistência.',
                    'Usinagem CNC de alta precisão.',
                    'Contrapesos com perfil aerodinâmico.',
                    'Alta resistência mecânica, à torção e à fadiga.',
                    'Disponível em diversos cursos.',
                    'Diâmetro dos moentes de biela personalizável, conforme a bronzina utilizada.',
                    'Configuração personalizada conforme a cilindrada desejada.',
                    'Indicado para motores aspirados, turboalimentados e aplicações com nitrometano.',
                ],
            },
            {
                tipo: 'texto',
                titulo: 'Fabricação sob medida',
                destaque: true,
                paragrafos: [
                    'Disponível em diferentes cursos e diâmetros de moentes de biela, permitindo ao cliente definir as especificações de acordo com seu projeto de motor.',
                ],
            },
            {
                tipo: 'texto',
                paragrafos: ['Tecnologia utilizada no Honda recordista mundial FWD All Motor – 4,659 segundos a 246 km/h nos 201 metros.'],
            },
        ],
        fechamento: 'Engenharia de alta performance, precisão dimensional e resistência para aplicações extremas de competição.',
    },
    {
        nome: 'Comandos de Válvulas MM Motorsport',
        titulo: 'Comandos de Válvulas MM Motorsport – Single Lobe | Special Order',
        categoria: 'Motor',
        imagem: '/mc177catalogo/comandos-mm.jpg',
        resumo: 'Comandos Single Lobe sob encomenda para Honda K-Series de competição movido a nitrometano.',
        introducao: [
            'Desenvolvidos especialmente para motores Honda K-Series de competição movidos a nitrometano, em aplicações de até 1.000 HP.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Características',
                itens: [
                    'Perfil Single Lobe.',
                    'Configuração exclusiva para nitrometano.',
                    'Graduação e levantamento personalizados conforme o projeto do motor.',
                    'Desenvolvidos para aplicações de extrema performance.',
                    'Fabricação sob encomenda (Special Order).',
                ],
            },
            {
                tipo: 'texto',
                destaque: true,
                paragrafos: ['Tecnologia utilizada no Honda aspirado recordista mundial, com a marca de 4,659 segundos a 246 km/h nos 201 metros.'],
            },
        ],
        fechamento: 'MM Motorsport – Engenharia desenvolvida nas pistas.',
    },
];
