// Catálogo de peças da página /mc177catalogo, em português, inglês e espanhol.
// Para editar um produto, altere só o texto do idioma aqui: a página monta o card e a ficha completa sozinha.

import type { Idioma } from '@/components/mc177/idioma';
export type { Idioma };
export type Categoria = 'Motor' | 'Embreagem';

export type Secao =
    | { tipo: 'lista'; titulo: string; itens: string[] }
    | { tipo: 'texto'; titulo?: string; paragrafos: string[]; destaque?: boolean }
    | { tipo: 'tabela'; titulo?: string; linhas: [string, string][] }
    | { tipo: 'grade'; titulo: string; colunas: string[]; linhas: string[][] }
    | { tipo: 'resultados'; titulo: string; recorde: string; marcas: { rotulo: string; valor: string }[] };

export interface Peca {
    id: IdPeca;
    categoria: Categoria;
    imagem: string;
    /** Preço de referência em reais, exibido como "a partir de" */
    aPartirDe?: number;
    /** Vendida em jogo: o preço cobre o jogo completo para o motor. */
    jogo?: boolean;
    /** Nome curto exibido no card */
    nome: string;
    /** Título completo exibido na ficha */
    titulo: string;
    /** Resumo exibido no card */
    resumo: string;
    /** Frase de abertura em destaque na ficha */
    chamada?: string;
    introducao: string[];
    secoes: Secao[];
    fechamento: string;
}

type IdPeca = 'bielas' | 'lockup' | 'embreagem' | 'stage1' | 'stage2' | 'junta' | 'pinos' | 'virabrequim' | 'comandos' | 'carter' | 'pistao' | 'aneis';
type Conteudo = Omit<Peca, 'id' | 'categoria' | 'imagem' | 'aPartirDe' | 'jogo'>;

// Preços "a partir de" informados pela equipe (em reais). Sem preço, o card mostra só "consulte".
const BASE: { id: IdPeca; categoria: Categoria; imagem: string; aPartirDe?: number; jogo?: boolean }[] = [
    { id: 'bielas', categoria: 'Motor', imagem: '/mc177catalogo/bielas-mtr.jpg', aPartirDe: 6800, jogo: true },
    { id: 'lockup', categoria: 'Embreagem', imagem: '/mc177catalogo/lockup-gen-2.jpg', aPartirDe: 4690 },
    { id: 'embreagem', categoria: 'Embreagem', imagem: '/mc177catalogo/embreagem-ceramic-power.jpg', aPartirDe: 20300 },
    { id: 'stage1', categoria: 'Embreagem', imagem: '/mc177catalogo/embreagem-xtreme-stage1.webp', aPartirDe: 8700 },
    { id: 'stage2', categoria: 'Embreagem', imagem: '/mc177catalogo/embreagem-xtreme-stage2.webp', aPartirDe: 14500 },
    { id: 'junta', categoria: 'Motor', imagem: '/mc177catalogo/junta-compe.jpg', aPartirDe: 1800 },
    { id: 'pinos', categoria: 'Motor', imagem: '/mc177catalogo/pinos-tp1.jpg', aPartirDe: 3500, jogo: true },
    { id: 'pistao', categoria: 'Motor', imagem: '/mc177catalogo/pistao-nitrometano.webp', aPartirDe: 7800, jogo: true },
    { id: 'aneis', categoria: 'Motor', imagem: '/mc177catalogo/aneis-nitrometano.webp', aPartirDe: 850, jogo: true },
    { id: 'virabrequim', categoria: 'Motor', imagem: '/mc177catalogo/virabrequim-4340.jpg', aPartirDe: 22000 },
    { id: 'comandos', categoria: 'Motor', imagem: '/mc177catalogo/comandos-mm.jpg', aPartirDe: 11500, jogo: true },
    { id: 'carter', categoria: 'Motor', imagem: '/mc177catalogo/carter-seco-colloc.webp', aPartirDe: 26000 },
];

/* =========================== PORTUGUÊS =========================== */

const PT: Record<IdPeca, Conteudo> = {
    bielas: {
        nome: 'Bielas de Alumínio MTR',
        titulo: 'Bielas de Alumínio MTR – Honda K-Series | 1.200 cv',
        resumo: 'Bielas nacionais para Honda K-Series, com dimensões personalizáveis e indicação de até 1.200 cv.',
        chamada: 'A tecnologia utilizada no Honda recordista mundial de arrancada – 4,659 segundos a 246 km/h no 1/8 de milha.',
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
                paragrafos: ['Disponíveis em diferentes comprimentos, diâmetros e dimensões, conforme as especificações do cliente e as necessidades de cada motor.'],
            },
        ],
        fechamento: 'Tecnologia brasileira. Desenvolvida para competição. Comprovada nas pistas por um recordista mundial.',
    },
    lockup: {
        nome: 'Lockup Gen 2 Brazilian Tuners',
        titulo: 'Lockup Gen 2 – Brazilian Tuners | Controle Pneumático de Embreagem',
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
                paragrafos: ['Acompanha suporte telefônico e remoto para instalação, configuração eletrônica, ajustes e acerto do equipamento.'],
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
    embreagem: {
        nome: 'Embreagem Centrífuga Ceramic Power Stage 3',
        titulo: 'Embreagem Centrífuga Ceramic Power Stage 3 – Alta Performance',
        resumo: 'Embreagem com acionamento centrífugo ajustável usada na passada de 1,151 s nos 60 pés do Civic 177.',
        chamada: 'A embreagem utilizada no Honda recordista mundial FWD All Motor, com impressionantes 1,151 segundos nos 60 pés e 4,659 segundos a 246 km/h no 1/8 de milha.',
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
                paragrafos: ['Disponível com diferentes configurações e compostos de discos, permitindo adequar o conjunto às características de cada motor, transmissão, peso do veículo e modalidade de competição.'],
            },
            {
                tipo: 'resultados',
                titulo: 'Resultados comprovados nas pistas',
                recorde: 'Recorde mundial FWD All Motor',
                marcas: [
                    { rotulo: '60 pés', valor: '1,151 s' },
                    { rotulo: '100 metros', valor: '3,051 s' },
                    { rotulo: '1/8 de milha', valor: '4,659 s' },
                    { rotulo: 'Velocidade final', valor: '246 km/h' },
                ],
            },
        ],
        fechamento: 'Ceramic Power – Tecnologia brasileira, precisão nas largadas e desempenho comprovado por recordes mundiais.',
    },
    stage1: {
        nome: 'Embreagem Xtreme Series Stage 1',
        titulo: 'Embreagem Xtreme Series Stage 1 – Até 1.800 HP',
        resumo: 'Embreagem de 2 ou 3 discos com pré-carga ajustável por fora, para arrancada, street e drift.',
        introducao: [
            'Desenvolvida para veículos de alta performance, a embreagem Xtreme Series Stage 1 oferece excelente capacidade de transmissão de torque, resistência e controle, sendo ideal para projetos de arrancada, street performance e drift.',
            'Fabricada em alumínio billet 7075-T6, com volante em aço 4140, proporciona alta resistência mecânica e confiabilidade em condições extremas de utilização.',
            'Seu sistema de pré-carga ajustável permite controlar o deslizamento da embreagem, melhorar a tração e prolongar a vida útil dos discos. O ajuste pode ser realizado externamente, sem a necessidade de remover a caixa de câmbio.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Principais características e benefícios',
                itens: [
                    'Pré-carga ajustável externamente.',
                    'Acionamento progressivo do pedal.',
                    'Maior controle do deslizamento nas largadas.',
                    'Disponível em versões de 2 e 3 discos.',
                    'Diâmetros de 190 mm e 250 mm.',
                    'Platô em alumínio billet 7075-T6.',
                    'Volante em aço 4140.',
                    'Discos de ferro sinterizado para arrancada.',
                    'Discos de cerâmica para street performance e drift.',
                    'Peso do conjunto entre 10 e 25,4 kg, dependendo da configuração.',
                ],
            },
            {
                tipo: 'grade',
                titulo: 'Especificações técnicas',
                colunas: ['Diâmetro', 'Discos', 'Torque máximo', 'Potência máxima'],
                linhas: [
                    ['190 mm', '2 discos', '103,7 kgfm', '1.000 HP'],
                    ['190 mm', '3 discos', '179,7 kgfm', '1.500 HP'],
                    ['250 mm', '2 discos', '152,1 kgfm', '1.300 HP'],
                    ['250 mm', '3 discos', '221,2 kgfm', '1.800 HP'],
                ],
            },
            {
                tipo: 'texto',
                destaque: true,
                paragrafos: ['Uma solução de alto desempenho para projetos que exigem máxima eficiência na transmissão de potência, facilidade de regulagem e durabilidade, sem abrir mão do controle durante a pilotagem.'],
            },
        ],
        fechamento: 'Alta performance, precisão nos ajustes e resistência para projetos extremos.',
    },
    stage2: {
        nome: 'Embreagem Centrífuga Stage 2 GEN 2',
        titulo: 'Embreagem Centrífuga Stage 2 GEN 2 – Até 3.000 HP',
        resumo: 'Centrífuga de segunda geração com pré-carga ajustável, exclusiva para arrancada, até 3.000 HP.',
        introducao: [
            'Desenvolvida exclusivamente para veículos de arrancada de alta performance, a embreagem centrífuga Stage 2 GEN 2 oferece máxima capacidade de transmissão de torque, controle de tração e precisão nos ajustes para projetos de preparação extrema.',
            'Seu sistema centrífugo ajustável aumenta progressivamente a pressão sobre os discos conforme a rotação do motor, permitindo controlar a transferência de potência durante a largada e ao longo da pista.',
            'A combinação do sistema centrífugo com a pré-carga ajustável permite adequar o funcionamento da embreagem às diferentes condições de pista, potência e características do veículo.',
            'Fabricada em alumínio billet 7075-T6, com volante em aço 4140 e discos de ferro sinterizado, oferece alta resistência mecânica e durabilidade em condições severas de competição.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Principais características e benefícios',
                itens: [
                    'Sistema centrífugo ajustável de segunda geração (GEN 2).',
                    'Aumento progressivo da pressão sobre os discos conforme o RPM.',
                    'Sistema de pré-carga ajustável.',
                    'Maior controle de deslizamento e tração nas largadas.',
                    'Regulagem externa, sem necessidade de remover a caixa de câmbio.',
                    'Acionamento progressivo do pedal.',
                    'Disponível em versões de 2 e 3 discos.',
                    'Diâmetros de 190 mm e 250 mm.',
                    'Platô em alumínio billet 7075-T6.',
                    'Volante em aço 4140.',
                    'Discos de ferro sinterizado de alta resistência.',
                    'Peso do conjunto entre 10 e 24,5 kg, dependendo da configuração.',
                ],
            },
            {
                tipo: 'grade',
                titulo: 'Especificações técnicas',
                colunas: ['Diâmetro', 'Discos', 'Torque máximo', 'Potência máxima'],
                linhas: [
                    ['190 mm', '2 discos', '179,7 kgfm', '1.500 HP'],
                    ['190 mm', '3 discos', '248,9 kgfm', '2.000 HP'],
                    ['250 mm', '2 discos', '248,9 kgfm', '2.000 HP'],
                    ['250 mm', '3 discos', '359,5 kgfm', '3.000 HP'],
                ],
            },
            {
                tipo: 'texto',
                destaque: true,
                paragrafos: [
                    'Um componente indispensável para projetos de arrancada que exigem controle preciso da transferência de potência, máxima eficiência nas largadas e capacidade de suportar níveis extremos de torque.',
                    'Produto desenvolvido exclusivamente para competição, não recomendado para utilização nas ruas.',
                ],
            },
        ],
        fechamento: 'Tecnologia de alto nível para quem busca recordes, máxima tração e performance sem limites.',
    },
    junta: {
        nome: 'Kit Junta de Cabeçote COMPE',
        titulo: 'Kit Junta de Cabeçote COMPE em Cobre + O-Rings de Inox – Alta Performance para Honda K-Series',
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
            { tipo: 'lista', titulo: 'O kit acompanha', itens: ['01 junta de cabeçote em cobre.', '04 anéis de vedação em aço inoxidável.'] },
            { tipo: 'texto', destaque: true, paragrafos: ['Disponível sob medida, conforme as necessidades de cada motor.'] },
        ],
        fechamento: 'Máxima vedação, resistência e economia nas manutenções de motores de competição.',
    },
    pinos: {
        nome: 'Pinos de Pistão TP1 MTR DLC',
        titulo: 'Jogo de Pinos de Pistão TP1 MTR 22 x 63 mm – DLC',
        resumo: 'Jogo de quatro pinos com revestimento DLC para reduzir atrito e desgaste em motores de competição.',
        chamada: 'Os mesmos pinos de pistão utilizados no Honda recordista mundial FWD All Motor, que percorreu o 1/8 de milha em 4,659 segundos a 246 km/h.',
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
            { tipo: 'texto', destaque: true, paragrafos: ['Tecnologia comprovada nas pistas pelo Honda aspirado de tração dianteira mais rápido do mundo.'] },
        ],
        fechamento: 'MTR Performance Parts – Qualidade, resistência e desempenho de nível mundial.',
    },
    virabrequim: {
        nome: 'Virabrequim Billet SAE 4340',
        titulo: 'Virabrequim Billet Aço 4340 – Honda K-Series | Alta Performance',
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
                paragrafos: ['Disponível em diferentes cursos e diâmetros de moentes de biela, permitindo ao cliente definir as especificações de acordo com seu projeto de motor.'],
            },
            { tipo: 'texto', paragrafos: ['Tecnologia utilizada no Honda recordista mundial FWD All Motor – 4,659 segundos a 246 km/h no 1/8 de milha.'] },
        ],
        fechamento: 'Engenharia de alta performance, precisão dimensional e resistência para aplicações extremas de competição.',
    },
    comandos: {
        nome: 'Comandos de Válvulas MM Motorsport',
        titulo: 'Comandos de Válvulas MM Motorsport – Single Lobe | Special Order',
        resumo: 'Comandos Single Lobe sob encomenda para Honda K-Series de competição movido a nitrometano.',
        introducao: ['Desenvolvidos especialmente para motores Honda K-Series de competição movidos a nitrometano, em aplicações de até 1.000 HP.'],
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
            { tipo: 'texto', destaque: true, paragrafos: ['Tecnologia utilizada no Honda aspirado recordista mundial, com a marca de 4,659 segundos a 246 km/h no 1/8 de milha.'] },
        ],
        fechamento: 'MM Motorsport – Engenharia desenvolvida nas pistas.',
    },
    carter: {
        nome: 'Kit Cárter Seco 3 em 1 Colloc',
        titulo: 'Kit Cárter Seco 3 em 1 – Honda K20/K24 | 2000 HP',
        resumo: 'Bomba de óleo, de vácuo e de combustível em um só conjunto no cárter, para até 2.000 HP.',
        introducao: [
            'Desenvolvido pela Colloc Bombas, este sistema de alto desempenho integra bomba de óleo, bomba de vácuo e bomba de combustível em um único conjunto acoplado ao cárter, proporcionando uma solução compacta e eficiente para motores de preparação extrema.',
            'Projetado para aplicações de até 2.000 HP, o conjunto é indispensável para projetos que exigem máxima confiabilidade, segurança e durabilidade do motor, mesmo sob condições severas de competição.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Principais características e benefícios',
                itens: [
                    'Sistema integrado de lubrificação por cárter seco.',
                    'Bomba de óleo, bomba de vácuo e bomba de combustível acopladas ao cárter.',
                    'Maior estabilidade da pressão de óleo.',
                    'Redução da pressão interna do cárter.',
                    'Redução das perdas mecânicas do motor.',
                    'Maior segurança e durabilidade dos componentes internos.',
                    'Cárter em alumínio usinado.',
                    'Design compacto e de alta performance.',
                    'Desenvolvido para aplicações de até 2.000 HP.',
                    'Compatível com motores Honda K20 e K24.',
                ],
            },
            {
                tipo: 'texto',
                destaque: true,
                paragrafos: ['Um produto indispensável para motores de competição de altíssima potência, desenvolvido para quem busca extrair o máximo desempenho sem abrir mão da segurança e da confiabilidade.'],
            },
        ],
        fechamento: 'Tecnologia de competição para projetos sem limites.',
    },
    pistao: {
        nome: 'Pistão Special Order Nitrometano',
        titulo: 'Pistão Special Order Nitrometano – 1.500 HP',
        resumo: 'Pistão em alumínio forjado, usinado em CNC 3D, para motores a nitrometano de até 1.500 HP.',
        introducao: [
            'Desenvolvido especialmente para motores de competição de altíssima performance, o pistão Special Order Nitrometano é fabricado em liga especial de alumínio forjado, projetado para suportar as extremas pressões e temperaturas de combustão em motores de até 1.500 HP utilizando nitrometano.',
            'Usinado em CNC 3D com quinas arredondadas, possui geometria desenvolvida para minimizar pontos quentes na câmara de combustão e reduzir concentrações de tensão.',
            'Conta com tratamento anodizado dourado para maior proteção superficial e revestimento antiatrito nas saias, contribuindo para a redução do desgaste e maior durabilidade do conjunto.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Especificações técnicas',
                itens: [
                    'Diâmetro: 90 mm.',
                    'Anéis: 1,5 / 1,5 / 2,8 mm.',
                    'Diâmetro do pino: 22 mm.',
                    'Buttons forjados.',
                    'Liga especial de alumínio forjado.',
                    'Usinagem de alta precisão em CNC 3D.',
                    'Geometria com quinas arredondadas.',
                    'Tratamento anodizado dourado.',
                    'Revestimento antiatrito nas saias.',
                    'Capacidade de potência projetada: 1.500 HP.',
                    'Aplicação: motores de competição a nitrometano.',
                    'Fabricação especial sob encomenda (Special Order).',
                ],
            },
            { tipo: 'texto', destaque: true, paragrafos: ['Desenvolvido para aplicações extremas, onde resistência mecânica, proteção térmica, confiabilidade e desempenho são indispensáveis.'] },
        ],
        fechamento: 'Tecnologia de competição para quem busca ultrapassar limites e quebrar recordes.',
    },
    aneis: {
        nome: 'Jogo de Anéis Special Order Nitrometano',
        titulo: 'Jogo de Anéis Special Order – Nitrometano',
        resumo: 'Anéis de compressão e de óleo para motores a nitrometano, em 89, 89,5 e 90 mm.',
        introducao: [
            'Desenvolvido especialmente para motores de competição de altíssima performance, o jogo de anéis Special Order Nitrometano foi projetado para aplicações que exigem elevada resistência às extremas pressões e temperaturas de combustão.',
            'Sua configuração proporciona eficiência na vedação dos cilindros, controle de óleo e melhor aproveitamento da pressão de combustão, contribuindo para o desempenho e a durabilidade do motor.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Especificações técnicas',
                itens: [
                    'Primeiro anel de compressão: 1,5 mm.',
                    'Segundo anel de compressão: 1,5 mm.',
                    'Anel de controle de óleo: 2,8 mm.',
                    'Diâmetros disponíveis: 89 mm, 89,5 mm e 90 mm.',
                    'Aplicação especial para motores a nitrometano.',
                    'Desenvolvido para motores de competição de alta potência.',
                    'Compatível com pistões Special Order com as respectivas medidas de canaletas.',
                ],
            },
            { tipo: 'texto', destaque: true, paragrafos: ['Ideal para preparações extremas, onde a eficiência de vedação, a resistência e a confiabilidade são fundamentais.'] },
        ],
        fechamento: 'Tecnologia de competição desenvolvida para máxima performance nas pistas.',
    },
};

/* =========================== ENGLISH =========================== */

const EN: Record<IdPeca, Conteudo> = {
    bielas: {
        nome: 'MTR Aluminum Connecting Rods',
        titulo: 'MTR Aluminum Connecting Rods – Honda K-Series | 1,200 hp',
        resumo: 'Brazilian-made rods for the Honda K-Series, with custom dimensions and rated up to 1,200 hp.',
        chamada: 'The technology used in the world-record Honda drag car – 4.659 seconds at 246 km/h (153 mph) in the 1/8 mile.',
        introducao: [
            'Developed through years of track experience, MTR aluminum connecting rods are 100% made in Brazil, with strict dimensional control, high machining precision and excellent weight balance, helping to reduce engine vibration.',
            'Designed for high-performance engines and racing applications, with fully custom manufacturing available to suit each project.',
        ],
        secoes: [
            {
                tipo: 'tabela',
                titulo: 'Technical specifications',
                linhas: [
                    ['Material', 'High-strength aluminum'],
                    ['Rated power', 'Up to 1,200 hp'],
                    ['Approximate weight', '495 g per rod, bolts included, in the reference configuration'],
                    ['Rod-to-rod weight variation', '±1 g'],
                    ['Bolts', 'MTR 3/8”'],
                    ['Piston pin diameter', '22 mm in the standard configuration'],
                    ['Center-to-center length', 'Customizable'],
                    ['Crankshaft bore diameter', 'Customizable'],
                    ['Piston pin bore diameter', 'Customizable'],
                    ['Brand', 'MTR'],
                    ['Manufacturing', '100% made in Brazil'],
                ],
            },
            {
                tipo: 'texto',
                titulo: 'Made to order',
                destaque: true,
                paragrafos: ['Available in different lengths, diameters and dimensions, according to customer specifications and the needs of each engine.'],
            },
        ],
        fechamento: 'Brazilian technology. Built for racing. Proven on the track by a world-record holder.',
    },
    lockup: {
        nome: 'Lockup Gen 2 Brazilian Tuners',
        titulo: 'Lockup Gen 2 – Brazilian Tuners | Pneumatic Clutch Control',
        resumo: 'CO₂ pneumatic control, managed by the ECU, to fine-tune clutch slip at launch.',
        introducao: [
            'Developed by Brazilian Tuners for high-performance applications, the second-generation Lockup helps control clutch slip, delivering greater precision in managing torque transfer to the wheels.',
            'Its CO₂ pneumatic actuation, electronically controlled by the ECU, allows strategic adjustments according to each vehicle’s needs and track conditions.',
            'Built with high-quality components, it offers precision, repeatability, reliability and easy adjustment.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Key benefits',
                itens: [
                    'Electronic control of clutch slip.',
                    'Better traction management.',
                    'More consistent launches.',
                    'Easy installation and tuning.',
                    'Excellent operating repeatability.',
                    'Ideal for high-performance drag racing vehicles.',
                ],
            },
            {
                tipo: 'lista',
                titulo: 'The complete kit includes',
                itens: [
                    '1 Lockup Gen 2.',
                    '1 zinc-plated bracket with position adjustment for the Lockup.',
                    '1 five-way solenoid valve – 12 V.',
                    '1 zinc-plated solenoid bracket.',
                    '3 straight 6 mm fittings – 1/8” BSP.',
                    '2 90° 6 mm fittings – 1/8” BSP.',
                    '2 pneumatic mufflers.',
                    '2 stainless steel M4 bolts to mount the solenoid.',
                    '1 stainless steel adjustment bolt with nut.',
                    '2 meters of 6 mm PU hose.',
                    '1 stop for the clutch release bearing fork.',
                ],
            },
            {
                tipo: 'texto',
                titulo: 'Specialized technical support',
                destaque: true,
                paragrafos: ['Includes phone and remote support for installation, electronic setup, adjustments and tuning of the equipment.'],
            },
            {
                tipo: 'tabela',
                linhas: [
                    ['Brand', 'Brazilian Tuners'],
                    ['Model', 'Lockup Generation 2'],
                    ['Actuation', 'CO₂ pneumatic'],
                    ['Management', 'Electronic via ECU'],
                ],
            },
        ],
        fechamento: 'More control, more precision and more consistency to get maximum performance on the track.',
    },
    embreagem: {
        nome: 'Ceramic Power Stage 3 Centrifugal Clutch',
        titulo: 'Ceramic Power Stage 3 Centrifugal Clutch – High Performance',
        resumo: 'Adjustable centrifugal clutch used on the Civic 177’s 1.151 s 60-foot pass.',
        chamada: 'The clutch used in the FWD All Motor world-record Honda, with an impressive 1.151 seconds over 60 feet and 4.659 seconds at 246 km/h (153 mph) in the 1/8 mile.',
        introducao: [
            'Developed specifically for race vehicles, the Ceramic Power centrifugal clutch offers precise control of torque transfer, allowing efficient management of traction and clutch slip during the launch.',
            'Its centrifugal system progressively adjusts the pressure on the discs according to engine rpm, so the clutch can be matched to power, torque and track grip conditions.',
            'With an easy-to-adjust system, it allows changes to the base pressure and centrifugal counterweights, providing more control, repeatability and consistency at launch.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Key features and benefits',
                itens: [
                    'Adjustable centrifugal actuation system.',
                    'Base pressure and counterweight adjustment.',
                    'Progressive control of clutch slip.',
                    'Several disc compound options.',
                    'Custom setups according to engine power and torque.',
                    'Can be tuned for different track conditions.',
                    'Easy adjustment and maintenance.',
                    'High precision and repeatability at launch.',
                    'Developed for high-performance applications.',
                    '100% Brazilian technology.',
                ],
            },
            {
                tipo: 'texto',
                titulo: 'Custom setups',
                destaque: true,
                paragrafos: ['Available with different setups and disc compounds, so the package can be matched to each engine, transmission, vehicle weight and racing class.'],
            },
            {
                tipo: 'resultados',
                titulo: 'Proven results on the track',
                recorde: 'FWD All Motor world record',
                marcas: [
                    { rotulo: '60 feet', valor: '1.151 s' },
                    { rotulo: '100 meters', valor: '3.051 s' },
                    { rotulo: '1/8 mile', valor: '4.659 s' },
                    { rotulo: 'Top speed', valor: '246 km/h' },
                ],
            },
        ],
        fechamento: 'Ceramic Power – Brazilian technology, precise launches and performance proven by world records.',
    },
    stage1: {
        nome: 'Xtreme Series Stage 1 Clutch',
        titulo: 'Xtreme Series Stage 1 Clutch – Up to 1,800 HP',
        resumo: '2- or 3-disc clutch with externally adjustable preload, for drag racing, street and drift.',
        introducao: [
            'Developed for high-performance vehicles, the Xtreme Series Stage 1 clutch offers excellent torque capacity, strength and control, making it ideal for drag racing, street performance and drift projects.',
            'Made from 7075-T6 billet aluminum with a 4140 steel flywheel, it delivers high mechanical strength and reliability under extreme conditions.',
            'Its adjustable preload system lets you control clutch slip, improve traction and extend disc life. Adjustments can be made externally, without removing the transmission.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Key features and benefits',
                itens: [
                    'Externally adjustable preload.',
                    'Progressive pedal engagement.',
                    'Better control of slip at launch.',
                    'Available in 2- and 3-disc versions.',
                    '190 mm and 250 mm diameters.',
                    '7075-T6 billet aluminum pressure plate.',
                    '4140 steel flywheel.',
                    'Sintered iron discs for drag racing.',
                    'Ceramic discs for street performance and drift.',
                    'Assembly weight between 10 and 25.4 kg, depending on configuration.',
                ],
            },
            {
                tipo: 'grade',
                titulo: 'Technical specifications',
                colunas: ['Diameter', 'Discs', 'Max torque', 'Max power'],
                linhas: [
                    ['190 mm', '2 discs', '103.7 kgf·m', '1,000 HP'],
                    ['190 mm', '3 discs', '179.7 kgf·m', '1,500 HP'],
                    ['250 mm', '2 discs', '152.1 kgf·m', '1,300 HP'],
                    ['250 mm', '3 discs', '221.2 kgf·m', '1,800 HP'],
                ],
            },
            {
                tipo: 'texto',
                destaque: true,
                paragrafos: ['A high-performance solution for projects that demand maximum power-transfer efficiency, easy adjustment and durability, without giving up control behind the wheel.'],
            },
        ],
        fechamento: 'High performance, precise adjustment and strength for extreme projects.',
    },
    stage2: {
        nome: 'Stage 2 GEN 2 Centrifugal Clutch',
        titulo: 'Stage 2 GEN 2 Centrifugal Clutch – Up to 3,000 HP',
        resumo: 'Second-generation centrifugal clutch with adjustable preload, drag racing only, up to 3,000 HP.',
        introducao: [
            'Developed exclusively for high-performance drag racing vehicles, the Stage 2 GEN 2 centrifugal clutch offers maximum torque capacity, traction control and precise adjustment for extreme builds.',
            'Its adjustable centrifugal system progressively increases the pressure on the discs as engine rpm rises, letting you control power transfer at launch and down the track.',
            'Combining the centrifugal system with adjustable preload lets you match the clutch to different track conditions, power levels and vehicle characteristics.',
            'Made from 7075-T6 billet aluminum, with a 4140 steel flywheel and sintered iron discs, it offers high mechanical strength and durability under severe racing conditions.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Key features and benefits',
                itens: [
                    'Second-generation (GEN 2) adjustable centrifugal system.',
                    'Disc pressure increases progressively with rpm.',
                    'Adjustable preload system.',
                    'Better control of slip and traction at launch.',
                    'External adjustment, no need to remove the transmission.',
                    'Progressive pedal engagement.',
                    'Available in 2- and 3-disc versions.',
                    '190 mm and 250 mm diameters.',
                    '7075-T6 billet aluminum pressure plate.',
                    '4140 steel flywheel.',
                    'High-strength sintered iron discs.',
                    'Assembly weight between 10 and 24.5 kg, depending on configuration.',
                ],
            },
            {
                tipo: 'grade',
                titulo: 'Technical specifications',
                colunas: ['Diameter', 'Discs', 'Max torque', 'Max power'],
                linhas: [
                    ['190 mm', '2 discs', '179.7 kgf·m', '1,500 HP'],
                    ['190 mm', '3 discs', '248.9 kgf·m', '2,000 HP'],
                    ['250 mm', '2 discs', '248.9 kgf·m', '2,000 HP'],
                    ['250 mm', '3 discs', '359.5 kgf·m', '3,000 HP'],
                ],
            },
            {
                tipo: 'texto',
                destaque: true,
                paragrafos: [
                    'An essential component for drag racing projects that demand precise control of power transfer, maximum launch efficiency and the ability to handle extreme torque.',
                    'Developed exclusively for racing; not recommended for street use.',
                ],
            },
        ],
        fechamento: 'Top-level technology for those chasing records, maximum traction and limitless performance.',
    },
    junta: {
        nome: 'COMPE Head Gasket Kit',
        titulo: 'COMPE Copper Head Gasket Kit + Stainless O-Rings – High Performance for Honda K-Series',
        resumo: 'Copper gasket and stainless steel sealing rings for racing Honda K-Series engines.',
        introducao: [
            'Developed for high-performance and racing engines, the copper head gasket set with stainless steel sealing rings provides excellent thermal and mechanical resistance, helping seal the combustion chambers in engines running high cylinder pressures.',
            'Ideal for naturally aspirated, turbocharged and racing applications running methanol, ethanol or nitromethane.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Key features and benefits',
                itens: [
                    'Copper head gasket.',
                    'Stainless steel sealing rings (O-rings).',
                    'High resistance to combustion temperatures and pressures.',
                    'Excellent sealing capability.',
                    'Available in several gasket thicknesses and ring heights.',
                    'Can be made in different diameters and sizes to suit the project.',
                    'Lets you set the compression ratio by choosing the gasket thickness.',
                    'Reusable after engine service, as long as it is inspected and reconditioned when necessary.',
                    'Recommended for high-performance and drag racing engines.',
                ],
            },
            { tipo: 'lista', titulo: 'The kit includes', itens: ['1 copper head gasket.', '4 stainless steel sealing rings.'] },
            { tipo: 'texto', destaque: true, paragrafos: ['Made to order, according to the needs of each engine.'] },
        ],
        fechamento: 'Maximum sealing, strength and savings on racing engine maintenance.',
    },
    pinos: {
        nome: 'MTR TP1 DLC Piston Pins',
        titulo: 'MTR TP1 Piston Pin Set 22 x 63 mm – DLC',
        resumo: 'Set of four DLC-coated pins to reduce friction and wear in racing engines.',
        chamada: 'The same piston pins used in the FWD All Motor world-record Honda, which covered the 1/8 mile in 4.659 seconds at 246 km/h (153 mph).',
        introducao: [
            'Developed for 1,200 hp high-performance and racing engines, MTR piston pins feature a DLC (Diamond-Like Carbon) surface treatment, a technology that provides a low friction coefficient, high surface hardness and greater wear resistance.',
            'Designed to withstand extreme operating conditions, they are recommended for engines subjected to high combustion pressures and mechanical loads.',
        ],
        secoes: [
            {
                tipo: 'tabela',
                titulo: 'Technical specifications',
                linhas: [
                    ['Brand', 'MTR Performance Parts'],
                    ['Outer diameter', '22 mm'],
                    ['Length', '63 mm'],
                    ['Surface treatment', 'DLC (Diamond-Like Carbon)'],
                    ['Quantity', '4 piston pins'],
                    ['Application', 'High-performance and racing engines'],
                ],
            },
            {
                tipo: 'lista',
                titulo: 'Key benefits',
                itens: [
                    'Less friction between pin, piston and connecting rod.',
                    'High wear resistance.',
                    'Greater surface hardness.',
                    'Excellent finish and dimensional accuracy.',
                    'Better protection against galling.',
                    'Recommended for naturally aspirated, turbocharged and nitromethane engines.',
                ],
            },
            { tipo: 'texto', destaque: true, paragrafos: ['Technology proven on the track by the world’s fastest naturally aspirated front-wheel-drive Honda.'] },
        ],
        fechamento: 'MTR Performance Parts – World-class quality, strength and performance.',
    },
    virabrequim: {
        nome: 'SAE 4340 Billet Crankshaft',
        titulo: '4340 Steel Billet Crankshaft – Honda K-Series | High Performance',
        resumo: 'Honda K-Series crankshaft machined from solid steel, with configurable stroke and journal diameter.',
        introducao: [
            'Developed for high-performance and racing engines, the Billet crankshaft is machined from a solid block of 4340 steel and heat-treated for high strength, delivering excellent mechanical properties and resistance to torsion and fatigue.',
            'Its aerodynamic design, with optimized counterweight profiles, helps reduce oil drag inside the engine.',
            'Designed for extreme applications, with custom manufacturing to suit each project.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Technical specifications and features',
                itens: [
                    'Material: special SAE 4340 Billet steel.',
                    'High-strength heat treatment.',
                    'High-precision CNC machining.',
                    'Aerodynamic counterweight profile.',
                    'High mechanical, torsional and fatigue strength.',
                    'Available in several strokes.',
                    'Rod journal diameter customizable to the bearing used.',
                    'Custom configuration for the desired displacement.',
                    'Recommended for naturally aspirated, turbocharged and nitromethane engines.',
                ],
            },
            {
                tipo: 'texto',
                titulo: 'Made to order',
                destaque: true,
                paragrafos: ['Available in different strokes and rod journal diameters, so customers can define the specifications for their engine project.'],
            },
            { tipo: 'texto', paragrafos: ['Technology used in the FWD All Motor world-record Honda – 4.659 seconds at 246 km/h (153 mph) in the 1/8 mile.'] },
        ],
        fechamento: 'High-performance engineering, dimensional accuracy and strength for extreme racing applications.',
    },
    comandos: {
        nome: 'MM Motorsport Camshafts',
        titulo: 'MM Motorsport Camshafts – Single Lobe | Special Order',
        resumo: 'Made-to-order Single Lobe camshafts for nitromethane-fueled racing Honda K-Series engines.',
        introducao: ['Developed specifically for nitromethane-fueled racing Honda K-Series engines, in applications up to 1,000 HP.'],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Features',
                itens: [
                    'Single Lobe profile.',
                    'Nitromethane-specific configuration.',
                    'Custom duration and lift for each engine project.',
                    'Developed for extreme performance applications.',
                    'Made to order (Special Order).',
                ],
            },
            { tipo: 'texto', destaque: true, paragrafos: ['Technology used in the world-record naturally aspirated Honda, with a 4.659-second pass at 246 km/h (153 mph) in the 1/8 mile.'] },
        ],
        fechamento: 'MM Motorsport – Engineering developed on the track.',
    },
    carter: {
        nome: 'Colloc 3-in-1 Dry Sump Kit',
        titulo: '3-in-1 Dry Sump Kit – Honda K20/K24 | 2000 HP',
        resumo: 'Oil, vacuum and fuel pumps in a single assembly on the oil pan, for up to 2,000 HP.',
        introducao: [
            'Developed by Colloc Bombas, this high-performance system combines the oil pump, vacuum pump and fuel pump in a single assembly mounted to the oil pan, providing a compact and efficient solution for extreme engine builds.',
            'Designed for applications up to 2,000 HP, the kit is essential for projects that demand maximum engine reliability, safety and durability, even under severe racing conditions.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Key features and benefits',
                itens: [
                    'Integrated dry sump lubrication system.',
                    'Oil pump, vacuum pump and fuel pump mounted to the oil pan.',
                    'More stable oil pressure.',
                    'Lower crankcase pressure.',
                    'Lower mechanical losses.',
                    'Greater safety and durability of internal components.',
                    'Machined aluminum oil pan.',
                    'Compact, high-performance design.',
                    'Developed for applications up to 2,000 HP.',
                    'Compatible with Honda K20 and K24 engines.',
                ],
            },
            {
                tipo: 'texto',
                destaque: true,
                paragrafos: ['An essential product for very high-power racing engines, built for those who want maximum performance without giving up safety and reliability.'],
            },
        ],
        fechamento: 'Racing technology for projects without limits.',
    },
    pistao: {
        nome: 'Special Order Nitromethane Piston',
        titulo: 'Special Order Nitromethane Piston – 1,500 HP',
        resumo: 'Forged aluminum piston, 3D CNC machined, for nitromethane engines up to 1,500 HP.',
        introducao: [
            'Developed specifically for ultra-high-performance racing engines, the Special Order Nitromethane piston is made from a special forged aluminum alloy, designed to withstand the extreme combustion pressures and temperatures of engines up to 1,500 HP running nitromethane.',
            '3D CNC machined with rounded edges, its geometry was developed to minimize hot spots in the combustion chamber and reduce stress concentrations.',
            'It features a gold anodized treatment for greater surface protection and an anti-friction coating on the skirts, helping reduce wear and increase the durability of the assembly.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Technical specifications',
                itens: [
                    'Diameter: 90 mm.',
                    'Rings: 1.5 / 1.5 / 2.8 mm.',
                    'Pin diameter: 22 mm.',
                    'Forged buttons.',
                    'Special forged aluminum alloy.',
                    'High-precision 3D CNC machining.',
                    'Geometry with rounded edges.',
                    'Gold anodized treatment.',
                    'Anti-friction coating on the skirts.',
                    'Designed power capacity: 1,500 HP.',
                    'Application: nitromethane racing engines.',
                    'Made to order (Special Order).',
                ],
            },
            { tipo: 'texto', destaque: true, paragrafos: ['Developed for extreme applications where mechanical strength, thermal protection, reliability and performance are essential.'] },
        ],
        fechamento: 'Racing technology for those who push limits and break records.',
    },
    aneis: {
        nome: 'Special Order Nitromethane Ring Set',
        titulo: 'Special Order Piston Ring Set – Nitromethane',
        resumo: 'Compression and oil rings for nitromethane engines, in 89, 89.5 and 90 mm.',
        introducao: [
            'Developed specifically for ultra-high-performance racing engines, the Special Order Nitromethane ring set was designed for applications that demand high resistance to extreme combustion pressures and temperatures.',
            'Its configuration provides efficient cylinder sealing, oil control and better use of combustion pressure, contributing to engine performance and durability.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Technical specifications',
                itens: [
                    'First compression ring: 1.5 mm.',
                    'Second compression ring: 1.5 mm.',
                    'Oil control ring: 2.8 mm.',
                    'Available diameters: 89 mm, 89.5 mm and 90 mm.',
                    'Special application for nitromethane engines.',
                    'Developed for high-power racing engines.',
                    'Compatible with Special Order pistons with matching ring groove dimensions.',
                ],
            },
            { tipo: 'texto', destaque: true, paragrafos: ['Ideal for extreme builds where sealing efficiency, strength and reliability are fundamental.'] },
        ],
        fechamento: 'Racing technology developed for maximum performance on the track.',
    },
};

/* =========================== ESPAÑOL =========================== */

const ES: Record<IdPeca, Conteudo> = {
    bielas: {
        nome: 'Bielas de Aluminio MTR',
        titulo: 'Bielas de Aluminio MTR – Honda K-Series | 1.200 hp',
        resumo: 'Bielas fabricadas en Brasil para Honda K-Series, con dimensiones personalizables y aptas hasta 1.200 hp.',
        chamada: 'La tecnología utilizada en el Honda récord mundial de arrancones – 4,659 segundos a 246 km/h en 1/8 de milla.',
        introducao: [
            'Desarrolladas a lo largo de años de experiencia en pista, las bielas de aluminio MTR se fabrican 100% en Brasil, con riguroso control dimensional, alta precisión de mecanizado y excelente equilibrio de peso, lo que contribuye a reducir las vibraciones del motor.',
            'Diseñadas para motores de alto rendimiento y aplicaciones de competición, con la posibilidad de fabricación totalmente personalizada según las necesidades de cada proyecto.',
        ],
        secoes: [
            {
                tipo: 'tabela',
                titulo: 'Especificaciones técnicas',
                linhas: [
                    ['Material', 'Aluminio de alta resistencia'],
                    ['Potencia indicada', 'Hasta 1.200 hp'],
                    ['Peso aproximado', '495 g por biela, tornillos incluidos, en la configuración de referencia'],
                    ['Variación de peso entre bielas', '±1 g'],
                    ['Tornillos', 'MTR 3/8”'],
                    ['Diámetro del perno de pistón', '22 mm en la configuración estándar'],
                    ['Distancia entre centros', 'Personalizable'],
                    ['Diámetro del alojamiento del cigüeñal', 'Personalizable'],
                    ['Diámetro del alojamiento del perno de pistón', 'Personalizable'],
                    ['Marca', 'MTR'],
                    ['Fabricación', '100% brasileña'],
                ],
            },
            {
                tipo: 'texto',
                titulo: 'Fabricación a medida',
                destaque: true,
                paragrafos: ['Disponibles en diferentes longitudes, diámetros y dimensiones, según las especificaciones del cliente y las necesidades de cada motor.'],
            },
        ],
        fechamento: 'Tecnología brasileña. Desarrollada para competición. Probada en pista por un récord mundial.',
    },
    lockup: {
        nome: 'Lockup Gen 2 Brazilian Tuners',
        titulo: 'Lockup Gen 2 – Brazilian Tuners | Control Neumático de Embrague',
        resumo: 'Control neumático por CO₂, gestionado por la ECU, para ajustar el deslizamiento del embrague en la salida.',
        introducao: [
            'Desarrollado por Brazilian Tuners para aplicaciones de alto rendimiento, el Lockup de segunda generación ayuda a controlar el deslizamiento del embrague, aportando mayor precisión en la gestión de la transferencia de torque a las ruedas.',
            'Su accionamiento neumático por CO₂, controlado electrónicamente por la ECU, permite ajustes estratégicos según las necesidades de cada vehículo y las condiciones de la pista.',
            'Fabricado con componentes de alta calidad, ofrece precisión, repetibilidad, confiabilidad y facilidad de ajuste.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Principales beneficios',
                itens: [
                    'Control electrónico del deslizamiento del embrague.',
                    'Mejor gestión de la tracción.',
                    'Mayor consistencia en las salidas.',
                    'Facilidad de instalación y puesta a punto.',
                    'Excelente repetibilidad de funcionamiento.',
                    'Ideal para vehículos de arrancones de alto rendimiento.',
                ],
            },
            {
                tipo: 'lista',
                titulo: 'El kit completo incluye',
                itens: [
                    '01 Lockup Gen 2.',
                    '01 soporte zincado con ajuste de posición para el Lockup.',
                    '01 válvula solenoide de 5 vías – 12 V.',
                    '01 soporte zincado para el solenoide.',
                    '03 conexiones rectas de 6 mm – 1/8” BSP.',
                    '02 conexiones de 90° de 6 mm – 1/8” BSP.',
                    '02 silenciadores neumáticos.',
                    '02 tornillos M4 de acero inoxidable para fijar el solenoide.',
                    '01 tornillo de ajuste con tuerca de acero inoxidable.',
                    '02 metros de manguera PU de 6 mm.',
                    '01 tope para la horquilla del rodamiento de embrague.',
                ],
            },
            {
                tipo: 'texto',
                titulo: 'Soporte técnico especializado',
                destaque: true,
                paragrafos: ['Incluye soporte telefónico y remoto para la instalación, configuración electrónica, ajustes y puesta a punto del equipo.'],
            },
            {
                tipo: 'tabela',
                linhas: [
                    ['Marca', 'Brazilian Tuners'],
                    ['Modelo', 'Lockup Generation 2'],
                    ['Accionamiento', 'Neumático por CO₂'],
                    ['Gestión', 'Electrónica vía ECU'],
                ],
            },
        ],
        fechamento: 'Más control, más precisión y más consistencia para obtener el máximo rendimiento en la pista.',
    },
    embreagem: {
        nome: 'Embrague Centrífugo Ceramic Power Stage 3',
        titulo: 'Embrague Centrífugo Ceramic Power Stage 3 – Alto Rendimiento',
        resumo: 'Embrague de accionamiento centrífugo ajustable utilizado en la pasada de 1,151 s en los 60 pies del Civic 177.',
        chamada: 'El embrague utilizado en el Honda récord mundial FWD All Motor, con impresionantes 1,151 segundos en los 60 pies y 4,659 segundos a 246 km/h en 1/8 de milla.',
        introducao: [
            'Desarrollado especialmente para vehículos de competición, el embrague centrífugo Ceramic Power ofrece precisión en el control de la transferencia de torque, permitiendo una gestión eficiente de la tracción y del deslizamiento del embrague durante la salida.',
            'Su sistema centrífugo permite ajustar progresivamente la presión sobre los discos según las revoluciones del motor, adecuando el funcionamiento del embrague a la potencia, al torque y a las condiciones de adherencia de la pista.',
            'Con un sistema de fácil ajuste, permite modificar la carga inicial y los contrapesos centrífugos, aportando mayor control, repetibilidad y consistencia en las salidas.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Principales características y beneficios',
                itens: [
                    'Sistema de accionamiento centrífugo ajustable.',
                    'Regulación de la carga inicial y de los contrapesos.',
                    'Control progresivo del deslizamiento del embrague.',
                    'Diversas opciones de compuestos de discos.',
                    'Configuraciones personalizadas según la potencia y el torque del motor.',
                    'Posibilidad de puesta a punto para diferentes condiciones de pista.',
                    'Facilidad de regulación y mantenimiento.',
                    'Alta precisión y repetibilidad en las salidas.',
                    'Desarrollado para aplicaciones de alto rendimiento.',
                    'Tecnología 100% brasileña.',
                ],
            },
            {
                tipo: 'texto',
                titulo: 'Configuraciones personalizadas',
                destaque: true,
                paragrafos: ['Disponible con diferentes configuraciones y compuestos de discos, para adecuar el conjunto a las características de cada motor, transmisión, peso del vehículo y modalidad de competición.'],
            },
            {
                tipo: 'resultados',
                titulo: 'Resultados probados en pista',
                recorde: 'Récord mundial FWD All Motor',
                marcas: [
                    { rotulo: '60 pies', valor: '1,151 s' },
                    { rotulo: '100 metros', valor: '3,051 s' },
                    { rotulo: '1/8 de milla', valor: '4,659 s' },
                    { rotulo: 'Velocidad final', valor: '246 km/h' },
                ],
            },
        ],
        fechamento: 'Ceramic Power – Tecnología brasileña, precisión en las salidas y rendimiento probado por récords mundiales.',
    },
    stage1: {
        nome: 'Embrague Xtreme Series Stage 1',
        titulo: 'Embrague Xtreme Series Stage 1 – Hasta 1.800 HP',
        resumo: 'Embrague de 2 o 3 discos con precarga ajustable desde afuera, para arrancones, calle y drift.',
        introducao: [
            'Desarrollado para vehículos de alto rendimiento, el embrague Xtreme Series Stage 1 ofrece excelente capacidad de transmisión de torque, resistencia y control, ideal para proyectos de arrancones, street performance y drift.',
            'Fabricado en aluminio billet 7075-T6, con volante de acero 4140, proporciona alta resistencia mecánica y confiabilidad en condiciones extremas de uso.',
            'Su sistema de precarga ajustable permite controlar el deslizamiento del embrague, mejorar la tracción y prolongar la vida útil de los discos. El ajuste se puede hacer desde afuera, sin necesidad de retirar la caja de cambios.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Principales características y beneficios',
                itens: [
                    'Precarga ajustable desde el exterior.',
                    'Accionamiento progresivo del pedal.',
                    'Mayor control del deslizamiento en las salidas.',
                    'Disponible en versiones de 2 y 3 discos.',
                    'Diámetros de 190 mm y 250 mm.',
                    'Plato de presión en aluminio billet 7075-T6.',
                    'Volante de acero 4140.',
                    'Discos de hierro sinterizado para arrancones.',
                    'Discos cerámicos para street performance y drift.',
                    'Peso del conjunto entre 10 y 25,4 kg, según la configuración.',
                ],
            },
            {
                tipo: 'grade',
                titulo: 'Especificaciones técnicas',
                colunas: ['Diámetro', 'Discos', 'Torque máximo', 'Potencia máxima'],
                linhas: [
                    ['190 mm', '2 discos', '103,7 kgfm', '1.000 HP'],
                    ['190 mm', '3 discos', '179,7 kgfm', '1.500 HP'],
                    ['250 mm', '2 discos', '152,1 kgfm', '1.300 HP'],
                    ['250 mm', '3 discos', '221,2 kgfm', '1.800 HP'],
                ],
            },
            {
                tipo: 'texto',
                destaque: true,
                paragrafos: ['Una solución de alto rendimiento para proyectos que exigen máxima eficiencia en la transmisión de potencia, facilidad de regulación y durabilidad, sin renunciar al control durante la conducción.'],
            },
        ],
        fechamento: 'Alto rendimiento, precisión en los ajustes y resistencia para proyectos extremos.',
    },
    stage2: {
        nome: 'Embrague Centrífugo Stage 2 GEN 2',
        titulo: 'Embrague Centrífugo Stage 2 GEN 2 – Hasta 3.000 HP',
        resumo: 'Centrífugo de segunda generación con precarga ajustable, exclusivo para arrancones, hasta 3.000 HP.',
        introducao: [
            'Desarrollado exclusivamente para vehículos de arrancones de alto rendimiento, el embrague centrífugo Stage 2 GEN 2 ofrece máxima capacidad de transmisión de torque, control de tracción y precisión en los ajustes para proyectos de preparación extrema.',
            'Su sistema centrífugo ajustable aumenta progresivamente la presión sobre los discos según las revoluciones del motor, permitiendo controlar la transferencia de potencia en la salida y a lo largo de la pista.',
            'La combinación del sistema centrífugo con la precarga ajustable permite adecuar el funcionamiento del embrague a las diferentes condiciones de pista, potencia y características del vehículo.',
            'Fabricado en aluminio billet 7075-T6, con volante de acero 4140 y discos de hierro sinterizado, ofrece alta resistencia mecánica y durabilidad en condiciones severas de competición.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Principales características y beneficios',
                itens: [
                    'Sistema centrífugo ajustable de segunda generación (GEN 2).',
                    'Aumento progresivo de la presión sobre los discos según las RPM.',
                    'Sistema de precarga ajustable.',
                    'Mayor control del deslizamiento y de la tracción en las salidas.',
                    'Regulación externa, sin necesidad de retirar la caja de cambios.',
                    'Accionamiento progresivo del pedal.',
                    'Disponible en versiones de 2 y 3 discos.',
                    'Diámetros de 190 mm y 250 mm.',
                    'Plato de presión en aluminio billet 7075-T6.',
                    'Volante de acero 4140.',
                    'Discos de hierro sinterizado de alta resistencia.',
                    'Peso del conjunto entre 10 y 24,5 kg, según la configuración.',
                ],
            },
            {
                tipo: 'grade',
                titulo: 'Especificaciones técnicas',
                colunas: ['Diámetro', 'Discos', 'Torque máximo', 'Potencia máxima'],
                linhas: [
                    ['190 mm', '2 discos', '179,7 kgfm', '1.500 HP'],
                    ['190 mm', '3 discos', '248,9 kgfm', '2.000 HP'],
                    ['250 mm', '2 discos', '248,9 kgfm', '2.000 HP'],
                    ['250 mm', '3 discos', '359,5 kgfm', '3.000 HP'],
                ],
            },
            {
                tipo: 'texto',
                destaque: true,
                paragrafos: [
                    'Un componente indispensable para proyectos de arrancones que exigen un control preciso de la transferencia de potencia, máxima eficiencia en las salidas y capacidad para soportar niveles extremos de torque.',
                    'Producto desarrollado exclusivamente para competición, no recomendado para uso en la calle.',
                ],
            },
        ],
        fechamento: 'Tecnología de alto nivel para quienes buscan récords, máxima tracción y rendimiento sin límites.',
    },
    junta: {
        nome: 'Kit Junta de Culata COMPE',
        titulo: 'Kit Junta de Culata COMPE de Cobre + O-Rings de Acero Inoxidable – Alto Rendimiento para Honda K-Series',
        resumo: 'Junta de cobre y anillos de sellado de acero inoxidable para motores Honda K-Series de competición.',
        introducao: [
            'Desarrollado para motores de alto rendimiento y competición, el conjunto de junta de culata de cobre con anillos de sellado de acero inoxidable ofrece excelente resistencia térmica y mecánica, ayudando a sellar las cámaras de combustión en motores sometidos a altas presiones.',
            'Ideal para motores atmosféricos, turboalimentados y aplicaciones de competición con metanol, etanol o nitrometano.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Principales características y beneficios',
                itens: [
                    'Junta de culata fabricada en cobre.',
                    'Anillos de sellado (O-Rings) de acero inoxidable.',
                    'Alta resistencia a las temperaturas y presiones de combustión.',
                    'Excelente capacidad de sellado.',
                    'Disponible en diversos espesores de junta y alturas de anillos.',
                    'Posibilidad de fabricación en diferentes diámetros y medidas, según el proyecto.',
                    'Permite ajustar la relación de compresión mediante la elección del espesor de la junta.',
                    'Conjunto reutilizable tras el mantenimiento del motor, siempre que se inspeccione y se reacondicione cuando sea necesario.',
                    'Indicado para motores de alto rendimiento y arrancones.',
                ],
            },
            { tipo: 'lista', titulo: 'El kit incluye', itens: ['01 junta de culata de cobre.', '04 anillos de sellado de acero inoxidable.'] },
            { tipo: 'texto', destaque: true, paragrafos: ['Disponible a medida, según las necesidades de cada motor.'] },
        ],
        fechamento: 'Máximo sellado, resistencia y ahorro en el mantenimiento de motores de competición.',
    },
    pinos: {
        nome: 'Pernos de Pistón TP1 MTR DLC',
        titulo: 'Juego de Pernos de Pistón TP1 MTR 22 x 63 mm – DLC',
        resumo: 'Juego de cuatro pernos con recubrimiento DLC para reducir la fricción y el desgaste en motores de competición.',
        chamada: 'Los mismos pernos de pistón utilizados en el Honda récord mundial FWD All Motor, que recorrió el 1/8 de milla en 4,659 segundos a 246 km/h.',
        introducao: [
            'Desarrollados para motores de alto rendimiento y competición de 1.200 hp, los pernos de pistón MTR cuentan con tratamiento superficial DLC (Diamond-Like Carbon), una tecnología que proporciona bajo coeficiente de fricción, elevada dureza superficial y mayor resistencia al desgaste.',
            'Diseñados para soportar condiciones extremas de funcionamiento, están indicados para motores sometidos a elevadas presiones de combustión y cargas mecánicas.',
        ],
        secoes: [
            {
                tipo: 'tabela',
                titulo: 'Especificaciones técnicas',
                linhas: [
                    ['Marca', 'MTR Performance Parts'],
                    ['Diámetro externo', '22 mm'],
                    ['Longitud', '63 mm'],
                    ['Tratamiento superficial', 'DLC (Diamond-Like Carbon)'],
                    ['Cantidad', '4 pernos de pistón'],
                    ['Aplicación', 'Motores de alto rendimiento y competición'],
                ],
            },
            {
                tipo: 'lista',
                titulo: 'Principales beneficios',
                itens: [
                    'Menor fricción entre el perno, el pistón y la biela.',
                    'Elevada resistencia al desgaste.',
                    'Mayor dureza superficial.',
                    'Excelente acabado y precisión dimensional.',
                    'Mayor protección contra el gripado.',
                    'Indicados para motores atmosféricos, turboalimentados y aplicaciones con nitrometano.',
                ],
            },
            { tipo: 'texto', destaque: true, paragrafos: ['Tecnología probada en pista por el Honda atmosférico de tracción delantera más rápido del mundo.'] },
        ],
        fechamento: 'MTR Performance Parts – Calidad, resistencia y rendimiento de nivel mundial.',
    },
    virabrequim: {
        nome: 'Cigüeñal Billet SAE 4340',
        titulo: 'Cigüeñal Billet de Acero 4340 – Honda K-Series | Alto Rendimiento',
        resumo: 'Cigüeñal para Honda K-Series mecanizado en acero macizo, con carrera y diámetro de muñequillas configurables.',
        introducao: [
            'Desarrollado para motores de alto rendimiento y competición, el cigüeñal Billet se mecaniza a partir de un bloque macizo de acero 4340, sometido a tratamiento térmico de alta resistencia, lo que le confiere excelentes propiedades mecánicas y resistencia a la torsión y a la fatiga.',
            'Su diseño aerodinámico, con contrapesos de perfil optimizado, contribuye a reducir el arrastre causado por el aceite dentro del motor.',
            'Diseñado para aplicaciones extremas, con fabricación personalizada según las necesidades de cada proyecto.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Especificaciones técnicas y características',
                itens: [
                    'Material: acero especial SAE 4340 Billet.',
                    'Tratamiento térmico de alta resistencia.',
                    'Mecanizado CNC de alta precisión.',
                    'Contrapesos con perfil aerodinámico.',
                    'Alta resistencia mecánica, a la torsión y a la fatiga.',
                    'Disponible en diversas carreras.',
                    'Diámetro de las muñequillas de biela personalizable según el cojinete utilizado.',
                    'Configuración personalizada según la cilindrada deseada.',
                    'Indicado para motores atmosféricos, turboalimentados y aplicaciones con nitrometano.',
                ],
            },
            {
                tipo: 'texto',
                titulo: 'Fabricación a medida',
                destaque: true,
                paragrafos: ['Disponible en diferentes carreras y diámetros de muñequillas de biela, para que el cliente defina las especificaciones de acuerdo con su proyecto de motor.'],
            },
            { tipo: 'texto', paragrafos: ['Tecnología utilizada en el Honda récord mundial FWD All Motor – 4,659 segundos a 246 km/h en 1/8 de milla.'] },
        ],
        fechamento: 'Ingeniería de alto rendimiento, precisión dimensional y resistencia para aplicaciones extremas de competición.',
    },
    comandos: {
        nome: 'Árboles de Levas MM Motorsport',
        titulo: 'Árboles de Levas MM Motorsport – Single Lobe | Special Order',
        resumo: 'Árboles de levas Single Lobe por encargo para Honda K-Series de competición con nitrometano.',
        introducao: ['Desarrollados especialmente para motores Honda K-Series de competición con nitrometano, en aplicaciones de hasta 1.000 HP.'],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Características',
                itens: [
                    'Perfil Single Lobe.',
                    'Configuración exclusiva para nitrometano.',
                    'Duración y alzada personalizadas según el proyecto del motor.',
                    'Desarrollados para aplicaciones de rendimiento extremo.',
                    'Fabricación por encargo (Special Order).',
                ],
            },
            { tipo: 'texto', destaque: true, paragrafos: ['Tecnología utilizada en el Honda atmosférico récord mundial, con la marca de 4,659 segundos a 246 km/h en 1/8 de milla.'] },
        ],
        fechamento: 'MM Motorsport – Ingeniería desarrollada en la pista.',
    },
    carter: {
        nome: 'Kit Cárter Seco 3 en 1 Colloc',
        titulo: 'Kit Cárter Seco 3 en 1 – Honda K20/K24 | 2000 HP',
        resumo: 'Bomba de aceite, de vacío y de combustible en un solo conjunto en el cárter, para hasta 2.000 HP.',
        introducao: [
            'Desarrollado por Colloc Bombas, este sistema de alto rendimiento integra la bomba de aceite, la bomba de vacío y la bomba de combustible en un único conjunto acoplado al cárter, ofreciendo una solución compacta y eficiente para motores de preparación extrema.',
            'Diseñado para aplicaciones de hasta 2.000 HP, el conjunto es indispensable para proyectos que exigen máxima confiabilidad, seguridad y durabilidad del motor, incluso en condiciones severas de competición.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Principales características y beneficios',
                itens: [
                    'Sistema integrado de lubricación por cárter seco.',
                    'Bomba de aceite, bomba de vacío y bomba de combustible acopladas al cárter.',
                    'Mayor estabilidad de la presión de aceite.',
                    'Reducción de la presión interna del cárter.',
                    'Reducción de las pérdidas mecánicas del motor.',
                    'Mayor seguridad y durabilidad de los componentes internos.',
                    'Cárter de aluminio mecanizado.',
                    'Diseño compacto y de alto rendimiento.',
                    'Desarrollado para aplicaciones de hasta 2.000 HP.',
                    'Compatible con motores Honda K20 y K24.',
                ],
            },
            {
                tipo: 'texto',
                destaque: true,
                paragrafos: ['Un producto indispensable para motores de competición de altísima potencia, desarrollado para quienes buscan el máximo rendimiento sin renunciar a la seguridad y la confiabilidad.'],
            },
        ],
        fechamento: 'Tecnología de competición para proyectos sin límites.',
    },
    pistao: {
        nome: 'Pistón Special Order Nitrometano',
        titulo: 'Pistón Special Order Nitrometano – 1.500 HP',
        resumo: 'Pistón de aluminio forjado, mecanizado en CNC 3D, para motores a nitrometano de hasta 1.500 HP.',
        introducao: [
            'Desarrollado especialmente para motores de competición de altísimo rendimiento, el pistón Special Order Nitrometano se fabrica en una aleación especial de aluminio forjado, diseñada para soportar las presiones y temperaturas extremas de combustión en motores de hasta 1.500 HP con nitrometano.',
            'Mecanizado en CNC 3D con bordes redondeados, su geometría fue desarrollada para minimizar los puntos calientes en la cámara de combustión y reducir las concentraciones de tensión.',
            'Cuenta con tratamiento anodizado dorado para mayor protección superficial y recubrimiento antifricción en las faldas, lo que contribuye a reducir el desgaste y aumentar la durabilidad del conjunto.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Especificaciones técnicas',
                itens: [
                    'Diámetro: 90 mm.',
                    'Anillos: 1,5 / 1,5 / 2,8 mm.',
                    'Diámetro del perno: 22 mm.',
                    'Buttons forjados.',
                    'Aleación especial de aluminio forjado.',
                    'Mecanizado de alta precisión en CNC 3D.',
                    'Geometría con bordes redondeados.',
                    'Tratamiento anodizado dorado.',
                    'Recubrimiento antifricción en las faldas.',
                    'Capacidad de potencia proyectada: 1.500 HP.',
                    'Aplicación: motores de competición a nitrometano.',
                    'Fabricación especial por encargo (Special Order).',
                ],
            },
            { tipo: 'texto', destaque: true, paragrafos: ['Desarrollado para aplicaciones extremas, donde la resistencia mecánica, la protección térmica, la confiabilidad y el rendimiento son indispensables.'] },
        ],
        fechamento: 'Tecnología de competición para quienes buscan superar límites y romper récords.',
    },
    aneis: {
        nome: 'Juego de Anillos Special Order Nitrometano',
        titulo: 'Juego de Anillos Special Order – Nitrometano',
        resumo: 'Anillos de compresión y de aceite para motores a nitrometano, en 89, 89,5 y 90 mm.',
        introducao: [
            'Desarrollado especialmente para motores de competición de altísimo rendimiento, el juego de anillos Special Order Nitrometano fue diseñado para aplicaciones que exigen una elevada resistencia a las presiones y temperaturas extremas de combustión.',
            'Su configuración proporciona un sellado eficiente de los cilindros, control de aceite y mejor aprovechamiento de la presión de combustión, contribuyendo al rendimiento y la durabilidad del motor.',
        ],
        secoes: [
            {
                tipo: 'lista',
                titulo: 'Especificaciones técnicas',
                itens: [
                    'Primer anillo de compresión: 1,5 mm.',
                    'Segundo anillo de compresión: 1,5 mm.',
                    'Anillo de control de aceite: 2,8 mm.',
                    'Diámetros disponibles: 89 mm, 89,5 mm y 90 mm.',
                    'Aplicación especial para motores a nitrometano.',
                    'Desarrollado para motores de competición de alta potencia.',
                    'Compatible con pistones Special Order con las medidas de ranura correspondientes.',
                ],
            },
            { tipo: 'texto', destaque: true, paragrafos: ['Ideal para preparaciones extremas, donde la eficiencia de sellado, la resistencia y la confiabilidad son fundamentales.'] },
        ],
        fechamento: 'Tecnología de competición desarrollada para el máximo rendimiento en la pista.',
    },
};

const CONTEUDO: Record<Idioma, Record<IdPeca, Conteudo>> = { pt: PT, en: EN, es: ES };

export const catalogoEm = (idioma: Idioma): Peca[] => BASE.map((b) => ({ ...b, ...CONTEUDO[idioma][b.id] }));
