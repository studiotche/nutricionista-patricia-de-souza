// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Nutricionista Menopausa e climatério - Patrícia de Souza"): nome, coordenadas.
// - Diretório local (localtreino.com): endereço completo, CEP e telefone do perfil do Google.
// - Doctoralia (perfil "Patrícia de Souza Pereira"): CRN, formação, bio, áreas tratadas e avaliações.
// - Instagram @nutripatisouza e Facebook /nutricoachpatriciadesouza: links dos perfis.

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
      days: "Atendimento particular",
      time: "Presencial no Centro de Canoas · Agendamento via WhatsApp",
    },
  ],
  googleProfile,
  // Nota e número de avaliações exibidos no selo da seção de depoimentos.
  rating: {
    score: "5,0",
    count: 29,
    source: "Doctoralia" as "Google" | "Doctoralia",
    url: doctoralia as string,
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
      "Nutricionista em Canoas/RS especialista em menopausa e climatério. Patrícia de Souza (CRN-2 9815): atendimento integrativo, humanizado e personalizado, com fitoterapia, no Centro de Canoas.",
    url: "https://studiotche.github.io/nutricionista-patricia-de-souza/",
    ogImage: "/assets/images/og-patricia-de-souza.jpg",
  },
  hero: {
    eyebrow: "Menopausa & Climatério · Centro de Canoas",
    title: "Nutricionista em Canoas, Patrícia de Souza",
    titleHighlight: "Patrícia de Souza",
    floatingKicker: "Especialista em",
    floatingTitle: "Menopausa e Climatério.",
    description:
      "Um acompanhamento integrativo, humanizado e personalizado para a mulher no climatério e na menopausa: atenção a cada sintoma, alimentação e fitoterapia, no Centro de Canoas.",
  },
  about: {
    eyebrow: "Muito prazer, sou a Patrícia!",
    title: "Um cuidado humanizado para cada fase da mulher",
    titleHighlight: "para cada fase da mulher",
    paragraphs: [
      "Sou nutricionista especialista em menopausa e climatério e trabalho com o tratamento integrativo.",
      "Prezo por um tratamento humanizado e personalizado para cada paciente que chega até mim. Olho com atenção para cada sintoma e ajudo você a entender como ele se relaciona com essa fase da vida.",
      "Me especializei em saúde da mulher e na prescrição de fitoterápicos. Sou formada pela Unisinos e atendo no Centro de Canoas, com horário agendado pelo WhatsApp.",
    ],
    monogram: "PS",
    monogramCaption: "menopausa e climatério",
  },
  trust: [
    "Especialista em menopausa e climatério",
    "Abordagem integrativa e fitoterapia",
    "Atendimento humanizado e particular",
  ],
  assets: {
    logo: "/assets/images/logo-nutricionista-patricia-de-souza.svg",
    logoWhite: "/assets/images/logo-nutricionista-patricia-de-souza-branco.svg",
    hero: "/assets/images/hero-patricia-de-souza.webp",
    about: "/assets/images/sobre-patricia-de-souza.webp",
    processBg: "/assets/images/fundo-folhas-patricia-de-souza.webp",
    favicon: "/assets/images/favicon-patricia-de-souza.webp",
  },
  // Fotos do consultório: a galeria da seção "Locais" só aparece quando houver imagens aqui.
  gallery: [] as { src: string; alt: string }[],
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

// Avaliações reais de pacientes no perfil da Patrícia no Doctoralia (nota 5,0 · 29 avaliações).
// Textos das pacientes, só com ajustes de pontuação. Quando o texto aparece cortado no site de origem,
// o depoimento termina na última frase completa.
// Para usar avaliações do Google, troque `source` para "Google" e `profile` para site.googleProfile.
export const testimonials: {
  name: string;
  city?: string;
  dateTime?: string;
  text: string;
  source: "Google" | "Doctoralia";
  profile?: string;
}[] = [
  {
    name: "Susana Terezinha Bernardes Rossa",
    dateTime: "2024-02-25",
    text: "Excelente atendimento. A Dra. Patrícia é muito tranquila, ouve com atenção, se mostra interessada no paciente.",
    source: "Doctoralia",
    profile: doctoralia,
  },
  {
    name: "Anna",
    dateTime: "2024-01-26",
    text: "A Dra. é super atenciosa. Consegue nos deixar à vontade e faz perguntas importantes para que o tratamento tenha eficácia.",
    source: "Doctoralia",
    profile: doctoralia,
  },
  {
    name: "Simone Fernandes",
    dateTime: "2024-01-11",
    text: "Profissional cuidadosa, simpática e assertiva aos meus objetivos. Já estava me aguardando antes do horário marcado.",
    source: "Doctoralia",
    profile: doctoralia,
  },
  {
    name: "Crisna",
    dateTime: "2024-02-25",
    text: "Ótima profissional, atenciosa, atendimento personalizado e humanizado.",
    source: "Doctoralia",
    profile: doctoralia,
  },
  {
    name: "Teresinha dos Santos",
    dateTime: "2024-01-24",
    text: "Excelente profissional, me sinto à vontade e segura. Ótimo atendimento em todos os aspectos.",
    source: "Doctoralia",
    profile: doctoralia,
  },
  {
    name: "Marlise Teixeira",
    dateTime: "2024-02-29",
    text: "Muito boa a consulta. Durante a consulta, tivemos possibilidade de esclarecer pontos importantes.",
    source: "Doctoralia",
    profile: doctoralia,
  },
];

export const locations = [
  {
    city: "Canoas",
    address: "R. Fioravante Milanês, 82 · Sala 401",
    district: "Centro · Canoas/RS · CEP 92010-240",
    note: "Clínica Multi Saúde Batista",
    type: "Presencial · Particular",
  },
] as const;

export const faqs = [
  [
    "Onde acontecem as consultas?",
    "No consultório da R. Fioravante Milanês, 82, sala 401, no Centro de Canoas/RS. O atendimento é presencial e particular.",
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
    "Não. O atendimento é particular, com horário agendado pelo WhatsApp.",
  ],
] as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Patrícia! Gostaria de mais informações para agendar uma consulta.")}`;
