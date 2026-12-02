export interface OpeningHourItem {
  label: string;
  value: string;
}

export interface ProtocolItem {
  id: string;
  title: string;
  tag: string;
  tagTone: 'coral' | 'bronze';
  description: string;
  image: string;
  imageAlt: string;
  imageTreatment: 'libertte' | 'recepcao' | 'parede' | 'cha';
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
  rating: '5,0',
  reviewCount: 31,
  headerWhatsappUrl: buildWhatsAppUrl(
    'Olá, vim pelo site da Clínica Kárita Mantovani e gostaria de agendar uma avaliação.'
  ),
  heroWhatsappUrl: buildWhatsAppUrl(
    'Olá, gostaria de agendar uma avaliação na Clínica Kárita Mantovani.'
  ),
  hours: [
    { label: 'Segunda a sexta', value: '09h às 20h' },
    { label: 'Sábado', value: '09h às 14h' },
    { label: 'Domingo', value: 'Fechado' },
  ] as OpeningHourItem[],
};

export const RIBBON_LINE_ONE: string[] = [
  'Libertte-se',
  'Método KM',
  'Detox 21',
  'Dreno X',
];

export const RIBBON_LINE_TWO: string[] = [
  'Rejuvenescimento Regenerativo',
  'Laser Lavieen',
  'Ozonioterapia',
  'Saúde Íntima Feminina',
];

export const PROTOCOLS: ProtocolItem[] = [
  {
    id: 'emagrecimento',
    title: 'Emagrecimento Sustentável',
    tag: 'Libertte-se, Método KM e Detox 21',
    tagTone: 'coral',
    description:
      'Acompanhamento individualizado com foco em alimentação equilibrada e consistência real, longe de fórmulas extremas.',
    image: 'assets/images/km-painel-libertte-se.webp',
    imageAlt: 'Parede com jardim vertical e emblema Libertte-se Emagrecimento Sustentável na clínica',
    imageTreatment: 'libertte',
    ctaLabel: 'Consultar avaliação para emagrecimento no WhatsApp',
    whatsappUrl: buildWhatsAppUrl(
      'Olá, gostaria de saber mais sobre a avaliação para emagrecimento sustentável na Clínica Kárita Mantovani.'
    ),
  },
  {
    id: 'corporal',
    title: 'Estética Corporal',
    tag: 'Dreno X e protocolos corporais',
    tagTone: 'bronze',
    description:
      'Drenagem linfática com sensação imediata de leveza, redução de celulite e cuidado direcionado para gordura localizada.',
    image: 'assets/images/km-recepcao-painel.webp',
    imageAlt: 'Recepção da Clínica Kárita Mantovani com painel ripado de madeira, fonte e folhagens',
    imageTreatment: 'recepcao',
    ctaLabel: 'Consultar tratamentos corporais no WhatsApp',
    whatsappUrl: buildWhatsAppUrl(
      'Olá, gostaria de consultar horários para tratamentos corporais e Dreno X na Clínica Kárita Mantovani.'
    ),
  },
  {
    id: 'facial',
    title: 'Pele e Rejuvenescimento',
    tag: 'Rejuvenescimento Regenerativo, Laser Day e Laser Lavieen',
    tagTone: 'bronze',
    description:
      'Procedimentos faciais desenhados para renovar a textura, a firmeza e a luminosidade natural da pele.',
    image: 'assets/images/km-parede-vinho.webp',
    imageAlt: 'Parede vinho marsala da Clínica Kárita Mantovani com letreiro espelhado',
    imageTreatment: 'parede',
    ctaLabel: 'Consultar tratamentos faciais no WhatsApp',
    whatsappUrl: buildWhatsAppUrl(
      'Olá, gostaria de agendar uma avaliação para rejuvenescimento e protocolos faciais na Clínica Kárita Mantovani.'
    ),
  },
  {
    id: 'integrativa',
    title: 'Saúde Integrativa e Íntima',
    tag: 'Ozonioterapia e Saúde Íntima Feminina',
    tagTone: 'bronze',
    description:
      'Protocolos integrativos de bem-estar, regeneração e cuidado íntimo feminino em ambiente reservado.',
    image: 'assets/images/km-cantinho-cha.webp',
    imageAlt: 'Estação de água, café e chá da recepção em madeira carvalho com quadro da flor de lótus',
    imageTreatment: 'cha',
    ctaLabel: 'Conversar sobre protocolos integrativos no WhatsApp',
    whatsappUrl: buildWhatsAppUrl(
      'Olá, gostaria de conversar sobre ozonioterapia e protocolos de saúde íntima feminina na Clínica Kárita Mantovani.'
    ),
  },
];

export const SANCTUARY_ITEMS: SanctuaryPhotoItem[] = [
  {
    image: 'assets/images/km-recepcao-painel.webp',
    alt: 'Entrada da clínica com painel ripado de madeira, banco de carvalho, fonte de água e plantas naturais',
    treatment: 'recepcao',
  },
  {
    image: 'assets/images/km-cantinho-cha.webp',
    alt: 'Cantinho de café, chá e água saborizada na recepção com quadro fine-art da flor de lótus',
    treatment: 'cha',
  },
  {
    image: 'assets/images/km-painel-libertte-se.webp',
    alt: 'Jardim vertical natural e emblema do programa Libertte-se Emagrecimento Sustentável',
    treatment: 'libertte',
  },
];

export const SANCTUARY_COLOPHON: string[] = [
  'Acessível para cadeirantes',
  'Estacionamento acessível',
  'Banheiro de gênero neutro',
  'Wi-Fi gratuito',
  'Espaço acolhedor LGBTQ+',
];

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    author: 'Fabiola Rodrigues',
    text: 'Me senti muito especial, uma profissional que aliás conhecimento técnico e teórico alinhado a individualidade do cliente, fiz o procedimentos de drenagem linfática, saindo da sessão com a certeza que é um tipo de tratamento wue fará parte da minha rotina, pois os benefícios são imediatos, muito obrigada.',
  },
  {
    author: 'Elen Zanoni',
    text: 'Ahhh falar da clínica é algo muito fácil, todos os tratamentos que me foram indicados foi de um grande sucesso, profissionais qualificados e atenciosos, ambiente agradável.',
  },
  {
    author: 'Pâmella Caroline',
    text: 'As meninas da clínica são incríveis super atenciosa, sempre cuidando de mim com o maior carinho, a recepcionista e maravilhosa sempre, sendo super simpática e educada com um sorriso lindo no rosto, e super dedicada com os horários de cada pacientes com uma mensagem bem criativa.',
  },
  {
    author: 'Rayane Cristina Gomes Do Nascimento',
    text: 'Experiência maravilhosa, atendimento e recepção impecável, fora o ambiente aconchegante e lindo. Fora o tratamento que renovou a minha pele, elas são incríveis. Amooooooo somente gratidão por todo cuidado.',
  },
  {
    author: 'Evandro Lopes',
    text: 'Participei do programa liberte-se em 2021, ao todo perdi 40kgs e todo processo foi muito bom, muito profissional e sem precisar de loucuras para perder peso, apenas alimentação saudável na quantidade e hora certa.',
  },
];
