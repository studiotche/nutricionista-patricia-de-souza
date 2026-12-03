// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Nutricionista Menopausa e climatério - Patrícia de Souza"): endereço, telefone,
//   horários (seg. a sex., 8h às 17h30, presencial e on-line), acessibilidade, pagamentos, nota 5,0
//   (19 avaliações), depoimentos e as fotos (hero, formatura, recepção e sala de atendimento).
// - Instagram @nutripatisouza: identidade visual (carmim sobre creme) e bio ("+100 mulheres transformadas").
// - Doctoralia (perfil "Patrícia de Souza Pereira"): CRN, formação, bio e áreas tratadas.

const googleProfile =
  "https://www.google.com/maps/place/Nutricionista+Menopausa+e+climat%C3%A9rio+-+Patr%C3%ADcia+de+Souza/@-29.920141,-51.1805206,17z/data=!4m6!3m5!1s0x4c532560ab2afe15:0xe917f5a3d1c3c6af!8m2!3d-29.920141!4d-51.1805206!16s%2Fg%2F11vsv5kr75";
const doctoralia =
  "https://www.doctoralia.com.br/patricia-de-souza-pereira/nutricionista/canoas";

export const site = {
  name: "Patrícia de Souza",
  shortName: "Nutri Patrícia",
  role: "Nutricionista",
  fullRole: "Nutricionista especialista em Menopausa e Climatério",
  city: "Canoas",
  state: "RS",
  region: "Canoas · Centro",
  crn: "CRN-2 9815",
  credentials:
    "Nutricionista · CRN-2 9815 · Especialista em Menopausa e Climatério · Fitoterapia · Formada pela Unisinos",
  phoneDisplay: "(51) 98439-8598",
  phoneLink: "5551984398598",
  telLink: "tel:+5551984398598",
  // TODO: confirmar um e-mail de contato com a profissional (fica de fora do site enquanto vazio).
  email: "",
  instagram: "https://www.instagram.com/nutripatisouza/",
  facebook: "https://www.facebook.com/nutricoachpatriciadesouza/",
  doctoralia,
  hours: [
    {
      days: "Segunda a sexta",
      time: "8h às 17h30 · Presencial e online, com agendamento",
    },
  ],
  googleProfile,
  googleRating: {
    score: "5,0",
  },
  geo: {
    latitude: -29.920141,
    longitude: -51.1805206,
  },
  streetAddress: "R. Fioravante Milanês, 82, Sala 401",
  postalCode: "92010-240",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-29.920141,-51.1805206&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  seo: {
    title: "Nutricionista em Canoas | Patrícia de Souza · Menopausa e Climatério",
    description:
      "Nutricionista em Canoas/RS especialista em menopausa e climatério. Patrícia de Souza (CRN-2 9815): atendimento integrativo, humanizado e personalizado, com fitoterapia, no Centro de Canoas e online.",
    url: "https://studiotche.github.io/nutricionista-patricia-de-souza/",
    ogImage: "/assets/images/og-patricia-de-souza.jpg",
  },
  hero: {
    eyebrow: "Menopausa & Climatério · Centro de Canoas",
    title: "Nutricionista em Canoas, Patrícia de Souza",
    titleHighlight: "Patrícia de Souza",
    floatingKicker: "Mais de 100 mulheres",
    floatingTitle: "transformadas.",
    description:
      "Te mostro o caminho para aliviar os sintomas do climatério e da menopausa, com um acompanhamento integrativo, humanizado e personalizado: alimentação, suplementação e fitoterapia, no Centro de Canoas e online.",
  },
  about: {
    eyebrow: "Muito prazer, sou a Patrícia!",
    title: "Um cuidado humanizado para cada fase da mulher",
    titleHighlight: "para cada fase da mulher",
    paragraphs: [
      "Sou nutricionista especialista em menopausa e climatério e trabalho com o tratamento integrativo.",
      "Prezo por um tratamento humanizado e personalizado para cada paciente que chega até mim. Olho com atenção para cada sintoma e ajudo você a entender como ele se relaciona com essa fase da vida.",
      "Me especializei em saúde da mulher e na prescrição de fitoterápicos. Sou formada pela Unisinos e atendo no Centro de Canoas e online, com horário agendado pelo WhatsApp.",
    ],
    monogram: "PS",
    monogramCaption: "menopausa e climatério",
  },
  trust: [
    "Especialista em menopausa e climatério",
    "Mais de 100 mulheres acompanhadas",
    "Consultas presenciais e online",
  ],
  assets: {
    logo: "/assets/images/logo-nutricionista-patricia-de-souza.svg",
    logoWhite: "/assets/images/logo-nutricionista-patricia-de-souza-branco.svg",
    hero: "/assets/images/hero-patricia-de-souza.webp",
    heroMobile: "/assets/images/hero-mobile-patricia-de-souza.webp",
    about: "/assets/images/sobre-patricia-de-souza.webp",
    processBg: "/assets/images/fundo-folhas-patricia-de-souza.webp",
    favicon: "/assets/images/favicon-patricia-de-souza.webp",
    consultorio: "/assets/images/consultorio-patricia-de-souza.webp",
    atendimento: "/assets/images/atendimento-patricia-de-souza.webp",
  },
} as const;

export const specialties = [
  {
    number: "01",
    icon: "/assets/images/flor.svg",
    title: "Climatério e Menopausa",
    text: "Acompanhamento nutricional para fogachos, insônia e sono picotado, ansiedade, queda da libido e as mudanças do corpo nessa fase.",
  },
  {
    number: "02",
    icon: "/assets/images/folha.svg",
    title: "Fitoterapia e Nutrição Integrativa",
    text: "Prescrição de fitoterápicos e um olhar integrativo, que conecta os sintomas à alimentação, à rotina e aos seus exames.",
  },
  {
    number: "03",
    icon: "/assets/images/maca.svg",
    title: "Peso e Saúde Metabólica",
    text: "Emagrecimento, diabetes tipo 2, osteoporose pós-menopausa e deficiência de vitamina D, com um plano que cabe na sua rotina.",
  },
] as const;

export const pillars = [
  {
    title: "Escuta atenta",
    text: "Uma consulta sem pressa, com tempo para entender a sua história, a sua rotina e cada sintoma.",
    icon: "/assets/images/pessoas.svg",
  },
  {
    title: "Plano personalizado",
    text: "Alimentação, suplementação e fitoterápicos pensados para os seus objetivos e para a fase que você está vivendo.",
    icon: "/assets/images/alvo.svg",
  },
  {
    title: "Acompanhamento próximo",
    text: "Retornos para ajustar o plano e esclarecer dúvidas, para você seguir com segurança e leveza.",
    icon: "/assets/images/pagina.svg",
  },
] as const;

// Avaliações reais do perfil da Patrícia no Google (nota 5,0 · 19 avaliações, publicadas há 1 a 2 anos).
// Textos das pacientes, só com ajustes de pontuação e digitação. No depoimento da Gisele, que foi escrito
// como uma carta, ficaram de fora só a saudação e a assinatura.
export const testimonials: {
  name: string;
  city?: string;
  dateTime?: string;
  text: string;
  profile?: string;
}[] = [
  {
    name: "Dany F. S.",
    text: "A Patrícia é uma ótima profissional. Recentemente fiz um tratamento para sintomas da menopausa e após 2 meses já tive melhoras significativas: meu sono e a névoa mental melhoraram, a ansiedade diminuiu e ganhei mais energia. Receita suplementos que ajudam muito, além de uma dieta com várias opções de alimentação e receitas. Muito atenciosa e sempre disposta a responder dúvidas. Me ajudou muito. Te agradeço de coração.",
    profile: site.googleProfile,
  },
  {
    name: "Gisele",
    text: "Gostaria de expressar minha imensa satisfação com o seu trabalho. Como sua paciente, tenho observado resultados significativos em pouco tempo. A perda de peso e o alívio dos sintomas da menopausa são notáveis e me motivam a continuar seguindo suas orientações e utilizando os suplementos recomendados. Sua abordagem profissional e o plano alimentar personalizado têm sido fundamentais para o meu bem-estar.",
    profile: site.googleProfile,
  },
  {
    name: "Fernanda Fortes",
    text: "Profissional super atenciosa e preocupada em atender as particularidades de cada paciente com total empatia. Repassa informações que agregam muita tranquilidade nesta fase tão importante e com tantas mudanças em nossas vidas (climatério/menopausa). Super recomendo!",
    profile: site.googleProfile,
  },
  {
    name: "Patrícia Nichele Amaral",
    text: "Excelente profissional e um amor de pessoa! Atendeu todas as minhas expectativas em relação à menopausa e, por meio de uma alimentação e suplementação personalizadas, conseguiu tratar de todos os meus sintomas. Recomendo de olhos fechados.",
    profile: site.googleProfile,
  },
  {
    name: "Adriana Marcolin Panizzi",
    text: "Tive uma melhora incrível fazendo tratamento. Profissional e pessoa excelente, muito dedicada no que faz, muito humana, interessada realmente em ajudar quem está nessa fase nada fácil. Super recomendo a todas as mulheres nessa situação.",
    profile: site.googleProfile,
  },
  {
    name: "Marcia Roselaine Luz de Jesus",
    text: "Nutricionista maravilhosa! Um trabalho bastante completo, onde ela trata não só a questão alimentar, mas um contexto de corpo e alma! Encontrei na Patrícia, mais do que uma nutricionista, uma amiga querida que me ajudou num momento muito difícil! Na questão dos distúrbios do climatério e menopausa, é expert!",
    profile: site.googleProfile,
  },
];

export const locations = [
  {
    city: "Canoas",
    address: "R. Fioravante Milanês, 82 · Sala 401",
    district: "Centro · Canoas/RS · CEP 92010-240",
    note: "Clínica Multi Saúde Batista · Entrada e estacionamento com acessibilidade para cadeira de rodas",
    type: "Presencial · Online · Particular",
  },
] as const;

export const faqs = [
  [
    "Onde acontecem as consultas?",
    "No consultório da R. Fioravante Milanês, 82, sala 401 (Clínica Multi Saúde Batista), no Centro de Canoas/RS, de segunda a sexta, das 8h às 17h30. Também atendo online, para quem mora em outras cidades ou estados.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} e escolher o melhor horário para a sua consulta.`,
  ],
  [
    "Em quais sintomas do climatério e da menopausa a nutrição pode ajudar?",
    "A alimentação e os fitoterápicos podem ajudar em fogachos, insônia e sono picotado, ansiedade, falta de libido, ganho de peso e na saúde dos ossos. O acompanhamento nutricional complementa, e não substitui, o cuidado com o seu ginecologista.",
  ],
  [
    "Você prescreve fitoterápicos?",
    "Sim. A prescrição de fitoterápicos faz parte da abordagem integrativa e é avaliada de forma individual, considerando os seus exames e os medicamentos que você já usa.",
  ],
  [
    "Atende outras questões, além da menopausa?",
    "Sim. Também acompanho emagrecimento e ganho de peso, diabetes tipo 2, osteoporose, deficiência de vitamina D e queixas digestivas como gastrite, refluxo, intolerância à lactose e doença celíaca.",
  ],
  [
    "O atendimento é por convênio?",
    "Não. O atendimento é particular, com horário agendado pelo WhatsApp. No consultório, você pode pagar com cartão de crédito, de débito ou por aproximação.",
  ],
] as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Patrícia! Gostaria de mais informações para agendar uma consulta.")}`;
