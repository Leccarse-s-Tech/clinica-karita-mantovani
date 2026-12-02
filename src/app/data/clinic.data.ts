export interface OpeningHourItem {
  label: string;
  value: string;
}

export interface CareItem {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappUrl: string;
}

export interface SanctuaryPhotoItem {
  image: string;
  alt: string;
  treatment: 'recepcao' | 'cha' | 'libertte';
}

export interface GoogleReviewItem {
  author: string;
  text: string;
}

const WHATSAPP_BASE = 'https://wa.me/5511984257459';

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Clinica+K%C3%A1rita+Mantovani+-+Emagrecimento+e+Est%C3%A9tica+Integrativa/@-23.4585684,-46.5303824,17z/data=!3m1!4b1!4m6!3m5!1s0x94cef546c9fa76f9:0xc7c98b168434a286!8m2!3d-23.4585684!4d-46.5303824!16s%2Fg%2F11t7fd_nxy';

export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Clinica+Karita+Mantovani,+R.+Delezinho+de+Almeida+Franco,+280,+Guarulhos+-+SP&output=embed';

export const CLINIC_INFO = {
  name: 'Clínica Kárita Mantovani',
  wordmark: 'Kárita Mantovani',
  subtitle: 'Emagrecimento e Estética Integrativa',
  founder: 'Dra. Kárita Mantovani',
  addressFull: 'R. Delezinho de Almeida Franco, 280, Jardim Maia, Guarulhos, SP, 07115-150',
  addressShort: 'R. Delezinho de Almeida Franco, 280, Jardim Maia, Guarulhos, SP',
  phoneDisplay: '(11) 98425-7459',
  whatsappBase: WHATSAPP_BASE,
  googleMapsUrl: GOOGLE_MAPS_URL,
  googleMapsEmbedUrl: GOOGLE_MAPS_EMBED_URL,
  instagramHandle: '@clinicakaritamantovani',
  instagramUrl: 'https://www.instagram.com/clinicakaritamantovani/',
  facebookHandle: 'esteticakaritamantovani',
  facebookUrl: 'https://www.facebook.com/esteticakaritamantovani',
  rating: '5.0',
  reviewCount: 31,
  headerWhatsappUrl: buildWhatsAppUrl(
    'Olá, vim pelo site da Clínica Kárita Mantovani e gostaria de agendar uma avaliação.'
  ),
  heroWhatsappUrl: buildWhatsAppUrl(
    'Olá, vim pelo site da Clínica Kárita Mantovani e quero agendar minha avaliação.'
  ),
  hours: [
    { label: 'Segunda a sexta', value: '09h às 20h' },
    { label: 'Sábado', value: '09h às 14h' },
    { label: 'Domingo', value: 'Fechado' },
  ] as OpeningHourItem[],
};

export const RIBBON_LINE_ONE: string[] = [
  'Emagrecimento Sustentável',
  'Drenagem Linfática',
  'Rejuvenescimento Facial',
  'Estética Corporal',
];

export const RIBBON_LINE_TWO: string[] = [
  'Saúde Íntima Feminina',
  'Ozonioterapia',
  'Cuidado Individualizado',
  'Jardim Maia, Guarulhos',
];

export const CARE_ITEMS: CareItem[] = [
  {
    id: 'emagrecimento',
    title: 'Emagrecimento sustentável',
    description:
      'Perder peso com saúde, alimentação equilibrada e acompanhamento próximo de verdade, inclusive pelo programa Libertte-se, sem dietas malucas nem efeito sanfona.',
    ctaLabel: 'Quero conversar sobre emagrecimento',
    whatsappUrl: buildWhatsAppUrl(
      'Olá, quero conversar sobre o acompanhamento para emagrecimento sustentável na Clínica Kárita Mantovani.'
    ),
  },
  {
    id: 'corporal',
    title: 'Corpo leve e drenagem linfática',
    description:
      'Sessões focadas em reduzir retenção de líquidos, aliviar o inchaço já na primeira visita e cuidar de celulite e gordura localizada com técnica e cuidado.',
    ctaLabel: 'Quero agendar uma drenagem',
    whatsappUrl: buildWhatsAppUrl(
      'Olá, quero agendar uma sessão de drenagem linfática na Clínica Kárita Mantovani.'
    ),
  },
  {
    id: 'facial',
    title: 'Renovação e firmeza da pele',
    description:
      'Tratamentos faciais e tecnologias a laser pensados para devolver viço, suavizar sinais do tempo e respeitar a naturalidade do seu rosto.',
    ctaLabel: 'Quero avaliar minha pele',
    whatsappUrl: buildWhatsAppUrl(
      'Olá, quero agendar uma avaliação para cuidar da minha pele na Clínica Kárita Mantovani.'
    ),
  },
  {
    id: 'integrativa',
    title: 'Saúde íntima e bem-estar integrativo',
    description:
      'Cuidado íntimo feminino e ozonioterapia conduzidos em ambiente reservado, com acolhimento, privacidade e olhar atento ao seu conforto.',
    ctaLabel: 'Quero tirar dúvidas no WhatsApp',
    whatsappUrl: buildWhatsAppUrl(
      'Olá, quero tirar dúvidas sobre saúde íntima feminina e ozonioterapia na Clínica Kárita Mantovani.'
    ),
  },
];

export const SANCTUARY_ITEMS: SanctuaryPhotoItem[] = [
  {
    image: 'assets/images/km-recepcao-painel.webp',
    alt: 'Entrada da clínica com painel de madeira, banco de carvalho, fonte de água e plantas naturais',
    treatment: 'recepcao',
  },
  {
    image: 'assets/images/km-cantinho-cha.webp',
    alt: 'Cantinho de café, chá e água saborizada na recepção com quadro fine-art da flor de lótus',
    treatment: 'cha',
  },
  {
    image: 'assets/images/km-painel-libertte-se.webp',
    alt: 'Parede verde natural e emblema do programa Libertte-se Emagrecimento Sustentável',
    treatment: 'libertte',
  },
];

export const FEATURED_REVIEW: GoogleReviewItem = {
  author: 'Evandro Lopes',
  text: 'Participei do programa liberte-se em 2021, ao todo perdi 40kgs e todo processo foi muito bom, muito profissional e sem precisar de loucuras para perder peso, apenas alimentação saudável na quantidade e hora certa.',
};

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    author: 'Sandra Nascimento',
    text: 'Passei hoje na clínica de estética da Dra. Karita Montovani e fiquei encantada! Desde a recepção até o atendimento, tudo foi impecável. A Dra. Karita é uma profissional extremamente competente, que transmite confiança e segurança. Ela escuta com atenção, explica tudo com clareza e se preocupa de verdade com o bem-estar e o resultado de cada paciente. O ambiente é acolhedor, organizado e muito limpo. Dá para ver o carinho e o profissionalismo em cada detalhe. Para quem procura um atendimento de qualidade, com uma profissional séria e dedicada, recomendo demais. Com certeza voltarei!',
  },
  {
    author: 'Alessandra Berton',
    text: 'Sou cliente assídua da KM a muitos anos, todos os procedimentos são realizados com excelência, cuidado e principalmente amor. A equipe toda é muito atenciosa e competente. No meu processo de emagrecimento perdi mais de 20 kilos e aprendi a controlar as dores da fibromialgia, foi um processo tranquilo e leve, porque eu sempre tipo o apoio necessário de toda a equipe. E fico muito feliz e tranquila em poder entregar minha filha adolescente aos cuidados da Dra Kárita e sua equipe.',
  },
  {
    author: 'Fabiola Rodrigues',
    text: 'Me senti muito especial, uma profissional que aliás conhecimento técnico e teórico alinhado a individualidade do cliente, fiz o procedimentos de drenagem linfática, saindo da sessão com a certeza que é um tipo de tratamento wue fará parte da minha rotina, pois os benefícios são imediatos, muito obrigada.',
  },
  {
    author: 'Rayane Cristina Gomes Do Nascimento',
    text: 'Experiência maravilhosa, atendimento e recepção impecável, fora o ambiente aconchegante e lindo. Fora o tratamento que renovou a minha pele, elas são incríveis. Amooooooo somente gratidão por todo cuidado.',
  },
  {
    author: 'Pâmella Caroline',
    text: 'As meninas da clínica são incríveis super atenciosa, sempre cuidando de mim com o maior carinho, a recepcionista e maravilhosa sempre, sendo super simpática e educada com um sorriso lindo no rosto, e super dedicada com os horários de cada pacientes com uma mensagem bem criativa.',
  },
  {
    author: 'Simone Brazan',
    text: 'Se tem lugar agradável, cheio de gentileza e muito amor com os clientes é aqui na clínica da Karita! Sem contar a pessoa especial que passa a fazer parte de nossas vidas… grata por tanto sempre Ka!',
  },
];
