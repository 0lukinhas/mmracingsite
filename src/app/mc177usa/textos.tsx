// Textos da página /mc177usa em português, inglês e espanhol.
// As mensagens do pedido e do comprovante que vão para o WhatsApp do Malton ficam
// sempre em português (estão na própria página), porque quem lê é ele.

import type { ReactNode } from 'react';
import type { Idioma } from '@/components/mc177/idioma';

const B = ({ children }: { children: ReactNode }) => <strong className="text-white">{children}</strong>;
const L = ({ children }: { children: ReactNode }) => <strong className="text-mm-orange">{children}</strong>;

type Textos = {
    tituloPagina: string;
    idioma: string;
    heroAlt: string;
    carro: string;
    recordista: string;
    hero1: string;
    hero2: string;
    hero3a: string;
    hero3b: string;
    hero3c: string;
    facaParte: string;
    facaParteTexto: string;
    verCamiseta: string;
    conhecer: string;
    pilares: [string, string, string];
    brasilMundo: string;
    historiaChamada: string;
    historiaTitulo1: string;
    historiaTitulo2: string;
    historia: ReactNode[];
    civicAlt: string;
    proximoPasso: string;
    missaoTitulo1: string;
    missaoTitulo2: string;
    missaoP1: string;
    missaoP2: ReactNode;
    edicaoOficial: string;
    camisetaTitulo1: string;
    camisetaTexto: string;
    mockupSelo: string;
    camisetaAlt: string;
    modelagem: string;
    edicao2027: string;
    valorEspecial: string;
    revertido: string;
    revertidoSub: string;
    /** Aviso só para quem está fora do Brasil (null em português) */
    foraDoBrasil: ReactNode | null;
    escolhaTamanhos: string;
    podeMais: string;
    guiaTamanhos: string | null;
    erroTamanho: string;
    esgotadoTitulo: (t: string) => string;
    esgotadoTexto: ReactNode;
    aviseMe: string;
    tamanho: string;
    ultimaUnidade: string;
    soNoEstoque: (n: number) => string;
    soTemos: (n: number) => string;
    diminuir: (t: string) => string;
    aumentar: (t: string) => string;
    calcularFrete: string;
    cotando: string;
    calcular: string;
    naoSeiCep: string;
    economico: string;
    chegaEm: (dias: number) => string;
    linhaCamisetas: (qtd: number, resumo: string) => string;
    linhaCamisetaSem: string;
    frete: string;
    calculeAcima: string;
    total: string;
    specs: [string, string, string];
    comprarAgora: string;
    pedirWhats: string;
    confianca: [string, string, string];
    duvidas: string;
    erros: {
        cep: string;
        semTransportadora: string;
        frete: string;
        atualizarFrete: string;
        aguardeFrete: string;
        digiteCep: string;
        cpf: string;
        campos: string;
        registrar: string;
    };
    acompanhe: string;
    sigaTitulo: string;
    instaTexto: string;
    rodapeTexto: string;
    direitos: string;
    fecharAviso: string;
    pedidoAndamento: (codigo: string, resumo: string, total: string) => ReactNode;
    verPix: string;
    continuarPedido: string;
    fechar: string;
    modalTitulo: string;
    totalRotulo: string;
    etapas: [string, string, string];
    dadosEnvio: string;
    campos: {
        nome: string;
        nomePh: string;
        cpf: string;
        whats: string;
        rua: string;
        ruaPh: string;
        numero: string;
        complemento: string;
        complementoPh: string;
        bairro: string;
        cidade: string;
        cep: string;
        pagador: string;
        pagadorPh: string;
    };
    registrando: string;
    continuar: string;
    pedidoRegistrado: (c: string) => string;
    corrigir: string;
    envieTitulo: string;
    envieTexto: ReactNode;
    enviarWhats: string;
    qrLiberado: string;
    confirmouTitulo: string;
    confirmouTexto: ReactNode;
    simEnviei: string;
    naoAbrir: string;
    pixEnviado: (c: string) => string;
    pixFaca: (total: string) => ReactNode;
    naoEnviou: string;
    pagamentoVia: string;
    copiado: string;
    copiarCodigo: string;
    ouChave: string;
    copiada: string;
    copiar: string;
    pagueAte: string;
    jaPaguei: string;
    obrigado: (c: string) => string;
    msgDuvidas: string;
    msgAviseMe: (t: string) => string;
    msgPedir: (resumo: string) => string;
};

export const TEXTOS_USA: Record<Idioma, Textos> = {
    pt: {
        tituloPagina: 'Malton Coimbra 177 | USA Tour 2027 - World Record All Motor Nitro',
        idioma: 'Idioma',
        heroAlt: 'Malton Coimbra e o Civic 177 - USA Tour 2027',
        carro: 'CARRO 177',
        recordista: 'RECORDISTA MUNDIAL',
        hero1: 'O HONDA ALL MOTOR MAIS RÁPIDO DO MUNDO.',
        hero2: 'PILOTADO, DESENVOLVIDO E CONSTRUÍDO POR MALTON COIMBRA.',
        hero3a: 'MAIS DE 90% DE NITROMETANO. UM PROJETO BRASILEIRO RUMO AOS',
        hero3b: '7 SEGUNDOS',
        hero3c: 'NOS EUA.',
        facaParte: 'FAÇA PARTE DA USA TOUR',
        facaParteTexto: 'COMPRE A CAMISETA OFICIAL E AJUDE A LEVAR ESTE PROJETO BRASILEIRO PARA AS PISTAS DOS ESTADOS UNIDOS.',
        verCamiseta: 'VER CAMISETA OFICIAL',
        conhecer: 'CONHECER A HISTÓRIA',
        pilares: ['SONHO', 'TRABALHO', 'RESULTADOS'],
        brasilMundo: 'BRASIL PARA O MUNDO',
        historiaChamada: 'A TRAJETÓRIA DO PILOTO E PREPARADOR',
        historiaTitulo1: 'QUEM É MALTON COIMBRA',
        historiaTitulo2: '& O CIVIC 177',
        historia: [
            <>Construir um carro recordista mundial não é fruto da sorte. É resultado de anos de trabalho incansável de <B>Malton Coimbra</B> na oficina, desenvolvendo cada detalhe do motor, cabeçote, chassi e calibração de injeção.</>,
            <>Enquanto a maioria dizia que era impossível um motor Honda 4 cilindros aspirado suportar o impacto violento do Nitrometano quase puro, Malton estudou a fundo a mecânica, quebrou paradigmas e colocou o carro para andar com <B>+ de 90% de Nitrometano</B>.</>,
            <>O resultado? O <L>Honda All Motor mais rápido do mundo</L> e a conquista do Recorde Mundial na categoria, provando a força e a inteligência da preparação brasileira nas pistas de arrancada.</>,
        ],
        civicAlt: 'Honda Civic 177 de Malton Coimbra na pista',
        proximoPasso: 'O PRÓXIMO PASSO',
        missaoTitulo1: 'LEVAR O HONDA BRASILEIRO',
        missaoTitulo2: 'PARA AS PISTAS DOS ESTADOS UNIDOS',
        missaoP1: 'Os Estados Unidos são a capital global do Drag Racing. A meta de Malton Coimbra é embarcar o Civic 177 em um contêiner, cruzar o continente e disputar de igual para igual contra os maiores nomes da arrancada mundial em solo americano.',
        missaoP2: <>Para viabilizar os custos de transporte internacional, logística, inscrições e equipe, criamos a <B>Camiseta Oficial USA Tour</B>. Comprando a sua, você ajuda diretamente a colocar esse carro na pista.</>,
        edicaoOficial: 'EDIÇÃO OFICIAL DA CAMPANHA',
        camisetaTitulo1: 'CAMISETA OFICIAL',
        camisetaTexto: 'Me apoie comprando uma camiseta oficial da USA TOUR. A verba será revertida totalmente para a tour.',
        mockupSelo: 'MOCKUP OFICIAL // FRENTE & COSTAS',
        camisetaAlt: 'Camiseta Oficial USA Tour 2027 - Malton Coimbra 177 - Frente e Costas',
        modelagem: 'Modelagem Streetwear • Estampa Frente & Costas',
        edicao2027: 'Edição Oficial 2027',
        valorEspecial: 'Valor Especial',
        revertido: '100% REVERTIDO',
        revertidoSub: 'Direto para a tour nos EUA',
        foraDoBrasil: null,
        escolhaTamanhos: 'Escolha o(s) tamanho(s):',
        podeMais: 'Pode escolher mais de um',
        guiaTamanhos: null,
        erroTamanho: 'Escolha pelo menos um tamanho para continuar.',
        esgotadoTitulo: (t) => `Tamanho ${t} esgotado no momento`,
        esgotadoTexto: <>Uma nova leva está sendo produzida. Toque em <B>Avise-me</B> e o Malton te chama no WhatsApp assim que o seu tamanho chegar.</>,
        aviseMe: 'AVISE-ME QUANDO CHEGAR ➔',
        tamanho: 'Tamanho',
        ultimaUnidade: 'Última unidade',
        soNoEstoque: (n) => `Só ${n} no estoque`,
        soTemos: (n) => `Só temos ${n} no estoque`,
        diminuir: (t) => `Diminuir tamanho ${t}`,
        aumentar: (t) => `Aumentar tamanho ${t}`,
        calcularFrete: 'Calcular Frete e Prazo',
        cotando: 'COTANDO...',
        calcular: 'CALCULAR',
        naoSeiCep: 'Não sei meu CEP ↗',
        economico: 'ECONÔMICO',
        chegaEm: (d) => `Chega em até ${d} dias úteis`,
        linhaCamisetas: (q, r) => `${q}x Camiseta Oficial 177 (${r}):`,
        linhaCamisetaSem: 'Camiseta Oficial 177 (escolha o tamanho):',
        frete: 'Frete',
        calculeAcima: 'Calcule acima',
        total: 'TOTAL',
        specs: [
            'Camiseta 100% algodão de alta gramatura e corte confortável',
            'Envio para todo o Brasil com código de rastreamento',
            '100% da verba revertida para a USA Tour 2027',
        ],
        comprarAgora: 'COMPRAR AGORA',
        pedirWhats: 'PEDIR PELO WHATSAPP ➔',
        confianca: ['🔒 Compra Segura', '📦 Envio Seguro com Rastreamento', '🏁 Apoio Oficial Piloto 177'],
        duvidas: 'Dúvidas sobre envio ou falar com a equipe? Clique aqui',
        erros: {
            cep: 'Digite um CEP válido com 8 números.',
            semTransportadora: 'Nenhuma transportadora disponível para esse CEP no momento.',
            frete: 'Não foi possível calcular o frete agora. Tente novamente.',
            atualizarFrete: 'Não foi possível atualizar o frete. Clique em CALCULAR novamente.',
            aguardeFrete: 'Aguarde a atualização do frete.',
            digiteCep: 'Digite seu CEP e clique em CALCULAR para ver o frete.',
            cpf: 'CPF inválido. Confira os números digitados.',
            campos: 'Preencha os campos destacados em vermelho para continuar.',
            registrar: 'Não conseguimos registrar seu pedido agora (verifique sua internet) e tente novamente. Se persistir, use o botão PEDIR PELO WHATSAPP.',
        },
        acompanhe: 'ACOMPANHE O MEU DIA A DIA',
        sigaTitulo: 'ME SIGA NO INSTAGRAM',
        instaTexto: 'Acompanhe de perto a minha rotina na oficina, os acertos no dinamômetro, passagens na pista e cada etapa da preparação do meu Civic 177 rumo aos Estados Unidos.',
        rodapeTexto: 'Site oficial da campanha para levar o Honda Civic recordista mundial aos Estados Unidos.',
        direitos: 'Todos os direitos reservados.',
        fecharAviso: 'Fechar aviso',
        pedidoAndamento: (c, r, t) => <>Você tem o pedido <L>{c}</L> em andamento ({r} • {t}).</>,
        verPix: 'VER PIX / ENVIAR COMPROVANTE ➔',
        continuarPedido: 'CONTINUAR PEDIDO ➔',
        fechar: 'Fechar',
        modalTitulo: 'Pedido // Camiseta USA Tour 2027',
        totalRotulo: 'Total',
        etapas: ['Seus dados', 'WhatsApp', 'Pix'],
        dadosEnvio: 'DADOS PARA ENVIO DA CAMISETA',
        campos: {
            nome: 'Nome Completo *',
            nomePh: 'Seu nome completo',
            cpf: 'CPF (para a etiqueta) *',
            whats: 'Seu WhatsApp *',
            rua: 'Rua / Logradouro *',
            ruaPh: 'Rua, Avenida...',
            numero: 'Número *',
            complemento: 'Complemento',
            complementoPh: 'Apto, Bloco...',
            bairro: 'Bairro *',
            cidade: 'Cidade / UF *',
            cep: 'CEP',
            pagador: 'Nome de quem vai pagar o Pix (se for outra pessoa)',
            pagadorPh: 'Deixe em branco se for você mesmo',
        },
        registrando: 'REGISTRANDO PEDIDO...',
        continuar: 'CONTINUAR ➔',
        pedidoRegistrado: (c) => `Pedido ${c} registrado`,
        corrigir: 'Corrigir dados',
        envieTitulo: 'Envie seu pedido para o Malton no WhatsApp',
        envieTexto: <>Etapa obrigatória: a mensagem já vai pronta com todos os seus dados. É só tocar em <strong>enviar</strong> no WhatsApp e voltar aqui para pagar o Pix.</>,
        enviarWhats: 'ENVIAR PEDIDO NO WHATSAPP ➔',
        qrLiberado: 'O QR Code do Pix é liberado logo depois de enviar o pedido.',
        confirmouTitulo: 'Você enviou a mensagem do pedido no WhatsApp?',
        confirmouTexto: <>O Malton só recebe o seu pedido quando você toca em <strong>enviar</strong> na conversa do WhatsApp.</>,
        simEnviei: 'SIM, JÁ ENVIEI — VER O PIX ➔',
        naoAbrir: 'NÃO, ABRIR O WHATSAPP DE NOVO',
        pixEnviado: (c) => `✓ Pedido ${c} enviado.`,
        pixFaca: (t) => <>Agora faça o Pix de <B>{t}</B>. Já pagou? Toque em <B>JÁ PAGUEI</B> lá embaixo.</>,
        naoEnviou: 'Não enviou? Abrir o WhatsApp de novo',
        pagamentoVia: 'PAGAMENTO VIA QR CODE OU PIX COPIA E COLA',
        copiado: 'Código copiado!',
        copiarCodigo: 'Copiar código Pix (copia e cola)',
        ouChave: 'Ou use a chave Pix (CPF):',
        copiada: 'Copiada!',
        copiar: 'Copiar',
        pagueAte: 'Pague em até:',
        jaPaguei: 'JÁ PAGUEI — ENVIAR COMPROVANTE ➔',
        obrigado: (c) => `Obrigado! Seu pedido ${c} está registrado. Anexe o comprovante na conversa do WhatsApp que acabou de abrir.`,
        msgDuvidas: 'Olá Malton! Vi a página da USA Tour 2027 e gostaria de saber mais sobre a camiseta oficial do Civic 177!',
        msgAviseMe: (t) => `Olá Malton! Quero a camiseta oficial do Civic 177 no tamanho ${t}, mas está esgotado no site. Pode me avisar quando chegar? 🙏`,
        msgPedir: (r) =>
            r
                ? `Olá Malton! Gostaria de pedir a Camiseta Oficial USA Tour 2027 (Carro 177): ${r}. Como faço para confirmar meu pedido e envio?`
                : `Olá Malton! Gostaria de pedir a Camiseta Oficial USA Tour 2027 (Carro 177). Como faço para confirmar meu pedido e envio?`,
    },

    en: {
        tituloPagina: 'Malton Coimbra 177 | USA Tour 2027 - World Record All Motor Nitro',
        idioma: 'Language',
        heroAlt: 'Malton Coimbra and the Civic 177 - USA Tour 2027',
        carro: 'CAR 177',
        recordista: 'WORLD RECORD HOLDER',
        hero1: 'THE FASTEST ALL MOTOR HONDA IN THE WORLD.',
        hero2: 'DRIVEN, DEVELOPED AND BUILT BY MALTON COIMBRA.',
        hero3a: 'OVER 90% NITROMETHANE. A BRAZILIAN PROJECT CHASING THE',
        hero3b: '7-SECOND ZONE',
        hero3c: 'IN THE USA.',
        facaParte: 'BE PART OF THE USA TOUR',
        facaParteTexto: 'BUY THE OFFICIAL T-SHIRT AND HELP TAKE THIS BRAZILIAN PROJECT TO THE DRAG STRIPS OF THE UNITED STATES.',
        verCamiseta: 'SEE THE OFFICIAL T-SHIRT',
        conhecer: 'READ THE STORY',
        pilares: ['DREAM', 'WORK', 'RESULTS'],
        brasilMundo: 'FROM BRAZIL TO THE WORLD',
        historiaChamada: 'THE DRIVER AND ENGINE BUILDER',
        historiaTitulo1: 'WHO IS MALTON COIMBRA',
        historiaTitulo2: '& THE CIVIC 177',
        historia: [
            <>Building a world-record car is not luck. It is the result of years of relentless work by <B>Malton Coimbra</B> in the shop, developing every detail of the engine, cylinder head, chassis and fuel injection calibration.</>,
            <>While most people said a naturally aspirated 4-cylinder Honda engine could never withstand the violent punch of nearly pure nitromethane, Malton studied the mechanics in depth, broke paradigms and put the car on track running <B>over 90% nitromethane</B>.</>,
            <>The result? The <L>fastest All Motor Honda in the world</L> and the World Record in its class, proving the strength and ingenuity of Brazilian engine building on the drag strip.</>,
        ],
        civicAlt: 'Malton Coimbra’s Honda Civic 177 on the track',
        proximoPasso: 'THE NEXT STEP',
        missaoTitulo1: 'TAKING THE BRAZILIAN HONDA',
        missaoTitulo2: 'TO THE DRAG STRIPS OF THE UNITED STATES',
        missaoP1: 'The United States is the global capital of drag racing. Malton Coimbra’s goal is to ship the Civic 177 in a container, cross the continent and race head to head against the biggest names in drag racing on American soil.',
        missaoP2: <>To cover international shipping, logistics, entry fees and crew, we created the <B>Official USA Tour T-Shirt</B>. By buying yours, you directly help put this car on the track.</>,
        edicaoOficial: 'OFFICIAL CAMPAIGN EDITION',
        camisetaTitulo1: 'OFFICIAL T-SHIRT',
        camisetaTexto: 'Support me by buying an official USA TOUR t-shirt. All proceeds go to the tour.',
        mockupSelo: 'OFFICIAL MOCKUP // FRONT & BACK',
        camisetaAlt: 'Official USA Tour 2027 T-Shirt - Malton Coimbra 177 - Front and Back',
        modelagem: 'Streetwear fit • Front & back print',
        edicao2027: 'Official 2027 Edition',
        valorEspecial: 'Special Price',
        revertido: '100% TO THE TOUR',
        revertidoSub: 'Straight to the USA tour',
        foraDoBrasil: (
            <>
                <B>Shipping within Brazil only.</B> Prices are in Brazilian reais (R$) and payment is by Pix. Outside Brazil? Talk to Malton on WhatsApp.
            </>
        ),
        escolhaTamanhos: 'Choose your size(s):',
        podeMais: 'You can pick more than one',
        guiaTamanhos: 'Brazilian sizes: P = S · M = M · G = L · GG = XL · G1–G3 = plus sizes',
        erroTamanho: 'Choose at least one size to continue.',
        esgotadoTitulo: (t) => `Size ${t} is sold out right now`,
        esgotadoTexto: <>A new batch is being made. Tap <B>Notify me</B> and Malton will message you on WhatsApp as soon as your size is back.</>,
        aviseMe: 'NOTIFY ME WHEN IT’S BACK ➔',
        tamanho: 'Size',
        ultimaUnidade: 'Last one',
        soNoEstoque: (n) => `Only ${n} in stock`,
        soTemos: (n) => `We only have ${n} in stock`,
        diminuir: (t) => `Decrease size ${t}`,
        aumentar: (t) => `Increase size ${t}`,
        calcularFrete: 'Shipping cost and time (Brazil)',
        cotando: 'QUOTING...',
        calcular: 'CALCULATE',
        naoSeiCep: 'Look up a CEP ↗',
        economico: 'CHEAPEST',
        chegaEm: (d) => `Arrives in up to ${d} business days`,
        linhaCamisetas: (q, r) => `${q}x Official T-Shirt 177 (${r}):`,
        linhaCamisetaSem: 'Official T-Shirt 177 (choose a size):',
        frete: 'Shipping',
        calculeAcima: 'Calculate above',
        total: 'TOTAL',
        specs: [
            '100% heavyweight cotton t-shirt with a comfortable fit',
            'Ships anywhere in Brazil with a tracking code',
            '100% of the proceeds go to the USA Tour 2027',
        ],
        comprarAgora: 'BUY NOW',
        pedirWhats: 'ORDER ON WHATSAPP ➔',
        confianca: ['🔒 Secure purchase', '📦 Tracked shipping', '🏁 Official support for car 177'],
        duvidas: 'Questions about shipping or want to talk to the team? Click here',
        erros: {
            cep: 'Enter a valid 8-digit CEP (Brazilian postal code).',
            semTransportadora: 'No carrier is available for this CEP right now.',
            frete: 'We couldn’t calculate shipping right now. Please try again.',
            atualizarFrete: 'We couldn’t update the shipping. Click CALCULATE again.',
            aguardeFrete: 'Please wait for the shipping to update.',
            digiteCep: 'Enter your CEP and click CALCULATE to see the shipping.',
            cpf: 'Invalid CPF. Please check the numbers.',
            campos: 'Fill in the fields highlighted in red to continue.',
            registrar: 'We couldn’t register your order right now (check your connection) — please try again. If it keeps happening, use the ORDER ON WHATSAPP button.',
        },
        acompanhe: 'FOLLOW MY DAILY ROUTINE',
        sigaTitulo: 'FOLLOW ME ON INSTAGRAM',
        instaTexto: 'Follow my routine in the shop up close: dyno tuning, passes on the track and every step of preparing my Civic 177 for the United States.',
        rodapeTexto: 'Official campaign website to take the world-record Honda Civic to the United States.',
        direitos: 'All rights reserved.',
        fecharAviso: 'Close notice',
        pedidoAndamento: (c, r, t) => <>You have order <L>{c}</L> in progress ({r} • {t}).</>,
        verPix: 'SEE PIX / SEND RECEIPT ➔',
        continuarPedido: 'CONTINUE ORDER ➔',
        fechar: 'Close',
        modalTitulo: 'Order // USA Tour 2027 T-Shirt',
        totalRotulo: 'Total',
        etapas: ['Your details', 'WhatsApp', 'Pix'],
        dadosEnvio: 'SHIPPING DETAILS',
        campos: {
            nome: 'Full name *',
            nomePh: 'Your full name',
            cpf: 'CPF (for the shipping label) *',
            whats: 'Your WhatsApp *',
            rua: 'Street *',
            ruaPh: 'Street, Avenue...',
            numero: 'Number *',
            complemento: 'Apt / unit',
            complementoPh: 'Apt, Block...',
            bairro: 'Neighborhood *',
            cidade: 'City / State *',
            cep: 'CEP',
            pagador: 'Name of the person paying the Pix (if someone else)',
            pagadorPh: 'Leave blank if it’s you',
        },
        registrando: 'REGISTERING ORDER...',
        continuar: 'CONTINUE ➔',
        pedidoRegistrado: (c) => `Order ${c} registered`,
        corrigir: 'Edit details',
        envieTitulo: 'Send your order to Malton on WhatsApp',
        envieTexto: <>Required step: the message is ready with all your details. Just tap <strong>send</strong> on WhatsApp and come back here to pay with Pix.</>,
        enviarWhats: 'SEND ORDER ON WHATSAPP ➔',
        qrLiberado: 'The Pix QR code shows up right after you send the order.',
        confirmouTitulo: 'Did you send the order message on WhatsApp?',
        confirmouTexto: <>Malton only receives your order once you tap <strong>send</strong> in the WhatsApp chat.</>,
        simEnviei: 'YES, I SENT IT — SHOW THE PIX ➔',
        naoAbrir: 'NO, OPEN WHATSAPP AGAIN',
        pixEnviado: (c) => `✓ Order ${c} sent.`,
        pixFaca: (t) => <>Now pay <B>{t}</B> with Pix. Already paid? Tap <B>I’VE PAID</B> below.</>,
        naoEnviou: 'Didn’t send it? Open WhatsApp again',
        pagamentoVia: 'PAY WITH THE QR CODE OR PIX COPY AND PASTE',
        copiado: 'Code copied!',
        copiarCodigo: 'Copy Pix code (copy and paste)',
        ouChave: 'Or use the Pix key (CPF):',
        copiada: 'Copied!',
        copiar: 'Copy',
        pagueAte: 'Pay within:',
        jaPaguei: 'I’VE PAID — SEND RECEIPT ➔',
        obrigado: (c) => `Thank you! Your order ${c} is registered. Attach the receipt in the WhatsApp chat that just opened.`,
        msgDuvidas: 'Hi Malton! I saw the USA Tour 2027 page and would like to know more about the official Civic 177 t-shirt!',
        msgAviseMe: (t) => `Hi Malton! I want the official Civic 177 t-shirt in size ${t}, but it’s sold out on the website. Can you let me know when it’s back? 🙏`,
        msgPedir: (r) =>
            r
                ? `Hi Malton! I’d like to order the Official USA Tour 2027 T-Shirt (Car 177): ${r}. How do I confirm my order and shipping?`
                : `Hi Malton! I’d like to order the Official USA Tour 2027 T-Shirt (Car 177). How do I confirm my order and shipping?`,
    },

    es: {
        tituloPagina: 'Malton Coimbra 177 | USA Tour 2027 - World Record All Motor Nitro',
        idioma: 'Idioma',
        heroAlt: 'Malton Coimbra y el Civic 177 - USA Tour 2027',
        carro: 'AUTO 177',
        recordista: 'RÉCORD MUNDIAL',
        hero1: 'EL HONDA ALL MOTOR MÁS RÁPIDO DEL MUNDO.',
        hero2: 'PILOTADO, DESARROLLADO Y CONSTRUIDO POR MALTON COIMBRA.',
        hero3a: 'MÁS DEL 90% DE NITROMETANO. UN PROYECTO BRASILEÑO RUMBO A LOS',
        hero3b: '7 SEGUNDOS',
        hero3c: 'EN EE. UU.',
        facaParte: 'SÉ PARTE DE LA USA TOUR',
        facaParteTexto: 'COMPRA LA CAMISETA OFICIAL Y AYUDA A LLEVAR ESTE PROYECTO BRASILEÑO A LAS PISTAS DE ESTADOS UNIDOS.',
        verCamiseta: 'VER CAMISETA OFICIAL',
        conhecer: 'CONOCER LA HISTORIA',
        pilares: ['SUEÑO', 'TRABAJO', 'RESULTADOS'],
        brasilMundo: 'DE BRASIL PARA EL MUNDO',
        historiaChamada: 'LA TRAYECTORIA DEL PILOTO Y PREPARADOR',
        historiaTitulo1: 'QUIÉN ES MALTON COIMBRA',
        historiaTitulo2: '& EL CIVIC 177',
        historia: [
            <>Construir un auto récord mundial no es cuestión de suerte. Es el resultado de años de trabajo incansable de <B>Malton Coimbra</B> en el taller, desarrollando cada detalle del motor, la culata, el chasis y la calibración de la inyección.</>,
            <>Mientras la mayoría decía que era imposible que un motor Honda de 4 cilindros atmosférico soportara el impacto violento del nitrometano casi puro, Malton estudió a fondo la mecánica, rompió paradigmas y puso el auto en pista con <B>más del 90% de nitrometano</B>.</>,
            <>¿El resultado? El <L>Honda All Motor más rápido del mundo</L> y el Récord Mundial en la categoría, demostrando la fuerza y la inteligencia de la preparación brasileña en las pistas de arrancones.</>,
        ],
        civicAlt: 'Honda Civic 177 de Malton Coimbra en la pista',
        proximoPasso: 'EL PRÓXIMO PASO',
        missaoTitulo1: 'LLEVAR EL HONDA BRASILEÑO',
        missaoTitulo2: 'A LAS PISTAS DE ESTADOS UNIDOS',
        missaoP1: 'Estados Unidos es la capital mundial del drag racing. La meta de Malton Coimbra es embarcar el Civic 177 en un contenedor, cruzar el continente y competir de igual a igual contra los mayores nombres de los arrancones en suelo estadounidense.',
        missaoP2: <>Para cubrir los costos de transporte internacional, logística, inscripciones y equipo, creamos la <B>Camiseta Oficial USA Tour</B>. Comprando la tuya, ayudas directamente a poner este auto en la pista.</>,
        edicaoOficial: 'EDICIÓN OFICIAL DE LA CAMPAÑA',
        camisetaTitulo1: 'CAMISETA OFICIAL',
        camisetaTexto: 'Apóyame comprando una camiseta oficial de la USA TOUR. Todo lo recaudado se destina a la gira.',
        mockupSelo: 'MOCKUP OFICIAL // FRENTE & ESPALDA',
        camisetaAlt: 'Camiseta Oficial USA Tour 2027 - Malton Coimbra 177 - Frente y Espalda',
        modelagem: 'Corte streetwear • Estampado frente y espalda',
        edicao2027: 'Edición Oficial 2027',
        valorEspecial: 'Precio Especial',
        revertido: '100% PARA LA GIRA',
        revertidoSub: 'Directo a la gira en EE. UU.',
        foraDoBrasil: (
            <>
                <B>Envíos solo dentro de Brasil.</B> Los precios están en reales (R$) y el pago es por Pix. ¿Estás fuera de Brasil? Habla con Malton por WhatsApp.
            </>
        ),
        escolhaTamanhos: 'Elige tu(s) talla(s):',
        podeMais: 'Puedes elegir más de una',
        guiaTamanhos: 'Tallas brasileñas: P = S · M = M · G = L · GG = XL · G1–G3 = tallas grandes',
        erroTamanho: 'Elige al menos una talla para continuar.',
        esgotadoTitulo: (t) => `Talla ${t} agotada por ahora`,
        esgotadoTexto: <>Se está produciendo un nuevo lote. Toca en <B>Avísame</B> y Malton te escribirá por WhatsApp en cuanto llegue tu talla.</>,
        aviseMe: 'AVÍSAME CUANDO LLEGUE ➔',
        tamanho: 'Talla',
        ultimaUnidade: 'Última unidad',
        soNoEstoque: (n) => `Solo ${n} en stock`,
        soTemos: (n) => `Solo tenemos ${n} en stock`,
        diminuir: (t) => `Disminuir talla ${t}`,
        aumentar: (t) => `Aumentar talla ${t}`,
        calcularFrete: 'Calcular envío y plazo (Brasil)',
        cotando: 'COTIZANDO...',
        calcular: 'CALCULAR',
        naoSeiCep: 'Buscar un CEP ↗',
        economico: 'ECONÓMICO',
        chegaEm: (d) => `Llega en hasta ${d} días hábiles`,
        linhaCamisetas: (q, r) => `${q}x Camiseta Oficial 177 (${r}):`,
        linhaCamisetaSem: 'Camiseta Oficial 177 (elige la talla):',
        frete: 'Envío',
        calculeAcima: 'Calcula arriba',
        total: 'TOTAL',
        specs: [
            'Camiseta 100% algodón de alto gramaje y corte cómodo',
            'Envío a todo Brasil con código de seguimiento',
            '100% de lo recaudado para la USA Tour 2027',
        ],
        comprarAgora: 'COMPRAR AHORA',
        pedirWhats: 'PEDIR POR WHATSAPP ➔',
        confianca: ['🔒 Compra segura', '📦 Envío con seguimiento', '🏁 Apoyo oficial al piloto 177'],
        duvidas: '¿Dudas sobre el envío o quieres hablar con el equipo? Haz clic aquí',
        erros: {
            cep: 'Ingresa un CEP válido de 8 números (código postal brasileño).',
            semTransportadora: 'No hay transportadoras disponibles para este CEP en este momento.',
            frete: 'No fue posible calcular el envío ahora. Inténtalo de nuevo.',
            atualizarFrete: 'No fue posible actualizar el envío. Haz clic en CALCULAR de nuevo.',
            aguardeFrete: 'Espera a que se actualice el envío.',
            digiteCep: 'Ingresa tu CEP y haz clic en CALCULAR para ver el envío.',
            cpf: 'CPF inválido. Revisa los números ingresados.',
            campos: 'Completa los campos marcados en rojo para continuar.',
            registrar: 'No pudimos registrar tu pedido ahora (revisa tu conexión). Inténtalo de nuevo y, si continúa, usa el botón PEDIR POR WHATSAPP.',
        },
        acompanhe: 'SIGUE MI DÍA A DÍA',
        sigaTitulo: 'SÍGUEME EN INSTAGRAM',
        instaTexto: 'Sigue de cerca mi rutina en el taller, los ajustes en el dinamómetro, las pasadas en pista y cada etapa de la preparación de mi Civic 177 rumbo a Estados Unidos.',
        rodapeTexto: 'Sitio oficial de la campaña para llevar el Honda Civic récord mundial a Estados Unidos.',
        direitos: 'Todos los derechos reservados.',
        fecharAviso: 'Cerrar aviso',
        pedidoAndamento: (c, r, t) => <>Tienes el pedido <L>{c}</L> en curso ({r} • {t}).</>,
        verPix: 'VER PIX / ENVIAR COMPROBANTE ➔',
        continuarPedido: 'CONTINUAR PEDIDO ➔',
        fechar: 'Cerrar',
        modalTitulo: 'Pedido // Camiseta USA Tour 2027',
        totalRotulo: 'Total',
        etapas: ['Tus datos', 'WhatsApp', 'Pix'],
        dadosEnvio: 'DATOS PARA EL ENVÍO',
        campos: {
            nome: 'Nombre completo *',
            nomePh: 'Tu nombre completo',
            cpf: 'CPF (para la etiqueta) *',
            whats: 'Tu WhatsApp *',
            rua: 'Calle *',
            ruaPh: 'Calle, Avenida...',
            numero: 'Número *',
            complemento: 'Complemento',
            complementoPh: 'Depto, Bloque...',
            bairro: 'Barrio *',
            cidade: 'Ciudad / Estado *',
            cep: 'CEP',
            pagador: 'Nombre de quien pagará el Pix (si es otra persona)',
            pagadorPh: 'Déjalo en blanco si eres tú',
        },
        registrando: 'REGISTRANDO PEDIDO...',
        continuar: 'CONTINUAR ➔',
        pedidoRegistrado: (c) => `Pedido ${c} registrado`,
        corrigir: 'Corregir datos',
        envieTitulo: 'Envía tu pedido a Malton por WhatsApp',
        envieTexto: <>Paso obligatorio: el mensaje ya va listo con todos tus datos. Solo toca <strong>enviar</strong> en WhatsApp y vuelve aquí para pagar el Pix.</>,
        enviarWhats: 'ENVIAR PEDIDO POR WHATSAPP ➔',
        qrLiberado: 'El código QR del Pix aparece justo después de enviar el pedido.',
        confirmouTitulo: '¿Enviaste el mensaje del pedido por WhatsApp?',
        confirmouTexto: <>Malton solo recibe tu pedido cuando tocas <strong>enviar</strong> en la conversación de WhatsApp.</>,
        simEnviei: 'SÍ, YA LO ENVIÉ — VER EL PIX ➔',
        naoAbrir: 'NO, ABRIR WHATSAPP DE NUEVO',
        pixEnviado: (c) => `✓ Pedido ${c} enviado.`,
        pixFaca: (t) => <>Ahora paga <B>{t}</B> por Pix. ¿Ya pagaste? Toca <B>YA PAGUÉ</B> abajo.</>,
        naoEnviou: '¿No lo enviaste? Abrir WhatsApp de nuevo',
        pagamentoVia: 'PAGO CON CÓDIGO QR O PIX COPIAR Y PEGAR',
        copiado: '¡Código copiado!',
        copiarCodigo: 'Copiar código Pix (copiar y pegar)',
        ouChave: 'O usa la clave Pix (CPF):',
        copiada: '¡Copiada!',
        copiar: 'Copiar',
        pagueAte: 'Paga en hasta:',
        jaPaguei: 'YA PAGUÉ — ENVIAR COMPROBANTE ➔',
        obrigado: (c) => `¡Gracias! Tu pedido ${c} está registrado. Adjunta el comprobante en la conversación de WhatsApp que se acaba de abrir.`,
        msgDuvidas: '¡Hola Malton! Vi la página de la USA Tour 2027 y me gustaría saber más sobre la camiseta oficial del Civic 177.',
        msgAviseMe: (t) => `¡Hola Malton! Quiero la camiseta oficial del Civic 177 en talla ${t}, pero está agotada en el sitio. ¿Me avisas cuando llegue? 🙏`,
        msgPedir: (r) =>
            r
                ? `¡Hola Malton! Me gustaría pedir la Camiseta Oficial USA Tour 2027 (Auto 177): ${r}. ¿Cómo confirmo mi pedido y el envío?`
                : `¡Hola Malton! Me gustaría pedir la Camiseta Oficial USA Tour 2027 (Auto 177). ¿Cómo confirmo mi pedido y el envío?`,
    },
};
