import { BenefitProduct, Testimonial, CredenciadaPlace } from '../types';

export const BENEFIT_PRODUCTS: BenefitProduct[] = [
  {
    id: 'multicredito',
    name: 'Multi Crédito',
    category: 'Multibenefícios · Crédito',
    headline: 'Vários benefícios em um só cartão.',
    description: 'O cartão principal da Vyra. Reúne os benefícios que a empresa escolhe oferecer em um cartão só, com o saldo organizado por categoria.',
    colorBg: '', colorText: '', accentColor: '#215CA6', iconName: 'Layers',
    cardStyle: 'multicredito',
    patCompliant: false,
    idealFor: 'Empresas que querem oferecer mais de um benefício sem multiplicar cartões e contratos.',
    features: ['Vários benefícios em um cartão', 'Saldo separado por categoria', 'Uma fatura só para o RH', 'Passou na maquininha, pronto'],
    highlight: '', tagline: '',
  },
  {
    id: 'multidebito',
    name: 'Multi Débito',
    category: 'Multibenefícios · Débito',
    headline: 'A versatilidade do Multi, na função débito.',
    description: 'Os benefícios reunidos em um só cartão, com o valor carregado pela empresa e usado direto do saldo.',
    colorBg: '', colorText: '', accentColor: '#215CA6', iconName: 'Layers',
    cardStyle: 'multidebito',
    patCompliant: false,
    idealFor: 'Equipes que precisam de flexibilidade no dia a dia com controle de saldo.',
    features: ['Vários benefícios em um cartão', 'Usa direto do saldo carregado', 'Recarga feita pela empresa', 'Saldo fácil de acompanhar'],
    highlight: '', tagline: '',
  },
  {
    id: 'alimentacao',
    name: 'Alimentação',
    category: 'Alimentação · Débito',
    headline: 'Comida na mesa, todo mês.',
    description: 'Uma forma simples e essencial de cuidar de quem está com sua empresa todos os dias. Válido para compra de gêneros alimentícios.',
    colorBg: '', colorText: '', accentColor: '#215CA6', iconName: 'ShoppingCart',
    cardStyle: 'alimentacao',
    patCompliant: true,
    idealFor: 'Supermercados, mercearias, açougues, padarias e feiras.',
    features: ['Dentro do PAT', 'Isenção de encargos sobre o benefício', 'Recarga mensal programada', 'Saldo fácil de acompanhar'],
    highlight: '', tagline: '',
  },
  {
    id: 'cesta',
    name: 'Cesta Básica',
    category: 'Cesta Básica · Débito',
    headline: 'A compra do mês garantida.',
    description: 'O valor da cesta vai direto para o cartão, e o colaborador escolhe o que levar no mercado. Válido para compra de gêneros alimentícios.',
    colorBg: '', colorText: '', accentColor: '#215CA6', iconName: 'ShoppingBasket',
    cardStyle: 'cesta',
    patCompliant: false,
    idealFor: 'Supermercados, mercearias e atacarejos.',
    features: ['Substitui a cesta física', 'O colaborador escolhe os produtos', 'Sem logística de entrega', 'Recarga mensal programada'],
    highlight: '', tagline: '',
  },
  {
    id: 'combustivel',
    name: 'Combustível',
    category: 'Mobilidade · Débito',
    headline: 'Para quem precisa ir mais longe.',
    description: 'Mais praticidade para deslocamentos diários e rotinas que não podem parar, sem adiantamento em dinheiro nem nota avulsa.',
    colorBg: '', colorText: '', accentColor: '#215CA6', iconName: 'Fuel',
    cardStyle: 'combustivel',
    patCompliant: false,
    idealFor: 'Postos de combustível e serviços automotivos.',
    features: ['Fim do adiantamento em dinheiro', 'Limites definidos pela empresa', 'Controle de gastos por colaborador', 'Passou na maquininha, pronto'],
    highlight: '', tagline: '',
  },
  {
    id: 'presente',
    name: 'Presente',
    category: 'Premiação · Débito',
    headline: 'Reconhecimento que sai do discurso.',
    description: 'Aniversário de casa, meta batida ou datas comemorativas. Um jeito concreto de dizer "a gente vê o seu valor".',
    colorBg: '', colorText: '', accentColor: '#215CA6', iconName: 'Gift',
    cardStyle: 'presente',
    patCompliant: false,
    idealFor: 'Premiações, campanhas internas e datas especiais.',
    features: ['Valor livre a cada campanha', 'O colaborador escolhe onde usar', 'Entrega rápida, sem logística', 'Lembrança que vira escolha'],
    highlight: '', tagline: '',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'Queríamos oferecer algo melhor para nossa equipe sem criar mais trabalho para o financeiro. A transição para a Vyra foi inacreditavelmente fluida, e o sentimento de valorização no time foi instantâneo.',
    author: 'Mariana Silveira',
    role: 'Diretora de Recursos Humanos',
    company: 'Logix Distribuidora & Logística',
    companySize: '180 colaboradores',
    metrics: '+38% de satisfação interna no primeiro trimestre',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '2',
    quote: 'Na nossa rede de lojas, o turnover era um desafio constante. Quando implementamos os cartões Vyra com alimentação e premiação por metas, as pessoas sentiram que a empresa realmente se importa.',
    author: 'Carlos Eduardo Ramos',
    role: 'Sócio & Diretor Operacional',
    company: 'Grupo Mercantil Aliança',
    companySize: '420 colaboradores',
    metrics: '-27% na taxa de rotatividade de funcionários',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '3',
    quote: 'O que mais nos surpreendeu foi o suporte. Quando precisamos de um lote emergencial para novas contratações, fomos atendidos por uma pessoa de verdade em minutos. Isso não existe nas grandes operadoras.',
    author: 'Beatriz Fonseca',
    role: 'Gerente de Gente e Gestão',
    company: 'Nova Terra Agroindustrial',
    companySize: '95 colaboradores',
    metrics: 'Zero horas gastas com burocracia de planilhas',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
  }
];

export const MOCK_CREDENCIADA_PLACES: CredenciadaPlace[] = [
  {
    id: 'p1',
    name: 'Supermercado Bom Preço - Centro',
    category: 'alimentacao',
    address: 'Av. Brigadeiro Luís Antônio, 3126',
    city: 'São Paulo - SP',
    distance: '450m',
    rating: 4.8,
    acceptedCards: ['Alimentação', 'Multi', 'You']
  },
  {
    id: 'p2',
    name: 'Restaurante Sabor & Arte Bistrô',
    category: 'refeicao',
    address: 'Rua Augusta, 1420',
    city: 'São Paulo - SP',
    distance: '700m',
    rating: 4.9,
    acceptedCards: ['Refeição', 'Multi', 'You', 'Presente']
  },
  {
    id: 'p3',
    name: 'Posto Rota Sul',
    category: 'combustivel',
    address: 'Av. das Nações Unidas, 8500',
    city: 'São Paulo - SP',
    distance: '1.2km',
    rating: 4.7,
    acceptedCards: ['Combustível', 'Corporativo', 'Multi']
  },
  {
    id: 'p4',
    name: 'Drogaria Bem Viver',
    category: 'farmacia',
    address: 'Av. Paulista, 2073',
    city: 'São Paulo - SP',
    distance: '850m',
    rating: 4.9,
    acceptedCards: ['Presente', 'Multi', 'You']
  },
  {
    id: 'p5',
    name: 'Livraria Página Viva',
    category: 'presente',
    address: 'Rua das Flores, 210',
    city: 'São Paulo - SP',
    distance: '2.1km',
    rating: 4.8,
    acceptedCards: ['Presente', 'You', 'Multi']
  },
  {
    id: 'p6',
    name: 'Padaria Villa Gourmet 24h',
    category: 'alimentacao',
    address: 'Alameda Santos, 980',
    city: 'São Paulo - SP',
    distance: '320m',
    rating: 4.9,
    acceptedCards: ['Alimentação', 'Refeição', 'Multi', 'You']
  }
];

export const FAQ_ITEMS = [
  {
    q: 'Minha empresa precisa ser grande para ter Vyra?',
    a: 'Não. A Vyra atende desde pequenas empresas com 2 ou 3 colaboradores até corporações com milhares de funcionários. Acreditamos que toda empresa, independentemente do porte, pode e deve valorizar quem trabalha com ela.'
  },
  {
    q: 'Quais benefícios posso oferecer para minha equipe?',
    a: 'Você pode oferecer Alimentação, Refeição, Combustível/Mobilidade, Cartão Presente/Premiação, Cartão You, Despesas Corporativas e Multibenefícios. Podemos combinar os cartões ideais para atender a convenção coletiva e a realidade da sua empresa.'
  },
  {
    q: 'Como meus funcionários usam o cartão no dia a dia?',
    a: 'Os cartões Vyra funcionam pela tarja magnética: é só passar o cartão na maquininha, do mesmo jeito que um cartão de débito. Além disso, os colaboradores contam com o app Vyra para consultar saldo, extrato e rede credenciada.'
  },
  {
    q: 'Onde o cartão Vyra é aceito?',
    a: 'Nossa rede conta com ampla aceitação nacional em supermercados, restaurantes, postos, farmácias e comércio em geral através das principais adquirentes e parceiros credenciados em todos os estados brasileiros.'
  },
  {
    q: 'Existe incentivo fiscal com a contratação da Vyra?',
    a: 'Sim! As empresas tributadas no Lucro Real cadastradas no Programa de Alimentação do Trabalhador (PAT) podem deduzir até 4% do imposto de renda devido (IRPJ), além de isenção de 100% de encargos sociais (INSS/FGTS) sobre os valores de benefícios concedidos.'
  },
  {
    q: 'Como minha empresa acompanha e faz a gestão dos pedidos?',
    a: 'Disponibilizamos o Portal do RH Vyra, uma plataforma simples e segura onde você agenda recargas, cadastra novos colaboradores, visualiza relatórios financeiros e emite faturas em poucos cliques.'
  },
  {
    q: 'Como faço para falar com o suporte se tiver alguma dúvida?',
    a: 'Nosso atendimento é realizado por pessoas de verdade via WhatsApp, telefone ou chamado direto na plataforma, sem labirintos de robôs demorados.'
  }
];
