export interface Cat {
  id: string;
  name: string;
  age: string;
  gender: "Macho" | "Fêmea";
  temperament: string;
  castrated: boolean;
  vaccinated: boolean;
  description: string;
  image: string;
}

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre a ONG", href: "#sobre" },
  { label: "Gatinhos", href: "#gatinhos" },
  { label: "Doações", href: "#doacoes" },
  { label: "Contato e Local", href: "#contato" },
];

export const MOCK_CATS: Cat[] = [
  {
    id: "1",
    name: "Mingau",
    age: "6 meses",
    gender: "Macho",
    temperament: "Brincalhão e dócil",
    castrated: true,
    vaccinated: true,
    description:
      "Resgatado ainda filhote, adora bolinhas de papel, dormir no colo e convive super bem com outros gatos.",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "2",
    name: "Amora",
    age: "1 ano e 2 meses",
    gender: "Fêmea",
    temperament: "Calma e carinhosa",
    castrated: true,
    vaccinated: true,
    description:
      "Gatinha tranquila que ama tomar sol na janela e receber carinho atrás das orelhas. Ideal para apartamento telado.",
    image:
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "3",
    name: "Frederico",
    age: "2 anos",
    gender: "Macho",
    temperament: "Companheiro e curioso",
    castrated: true,
    vaccinated: true,
    description:
      "Frajolinha muito expressivo que segue você pela casa inteira para acompanhar tudo o que está fazendo.",
    image:
      "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "4",
    name: "Luna",
    age: "4 meses",
    gender: "Fêmea",
    temperament: "Energética e amorosa",
    castrated: false,
    vaccinated: true,
    description:
      "Filhotinha cheia de energia que ronrona só de olhar para ela. Tem castração garantida pela ONG aos 6 meses.",
    image:
      "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "5",
    name: "Simba",
    age: "3 anos",
    gender: "Macho",
    temperament: "Tranquilo e observador",
    castrated: true,
    vaccinated: true,
    description:
      "Um laranjinha sereno que adora sonecas longas e petiscos. Já está testado negativo para FIV/FeLV.",
    image:
      "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "6",
    name: "Mel",
    age: "8 meses",
    gender: "Fêmea",
    temperament: "Afetuosa e sociável",
    castrated: true,
    vaccinated: true,
    description:
      "Muito apegada a humanos, adora dormir aos pés da cama e se adapta rápido a novos ambientes.",
    image:
      "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=80",
  },
];

export const ONG_INFO = {
  name: "Bigodes do Bem",
  tagline: "Resgatando, cuidando e conectando gatinhos a lares cheios de amor.",
  phone: "(21) 99999-1234",
  email: "contato@bigodesdobem.org.br",
  instagram: "@bigodesdobem.ong",
  address: "Rua das Acácias, 240 - Icaraí, Niterói - RJ",
  visitingHours: "Sábados e Domingos, das 10h às 16h (com agendamento)",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14701.18460329444!2d-43.11867375!3d-22.9024491!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9983e401207c9b%3A0x8c273230f29b9f11!2zSWNhcmHDrSwgTml0ZXLDs2kgLSBSSg!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr",
};

export const DONATION_INFO = {
  pixKey: "doacoes@bigodesdobem.org.br",
  pixKeyType: "E-mail",
  bankName: "Banco Nubank (260)",
  accountHolder: "Associação Protetora Bigodes do Bem",
  suggestedValues: [
    {
      amount: "R$ 25",
      impact: "Garante 1 kg de ração super premium para filhotes.",
    },
    {
      amount: "R$ 50",
      impact: "Custeia vermífugo e antipulgas para um resgatado.",
    },
    {
      amount: "R$ 100",
      impact: "Ajuda nos exames e na vacinação completa de um gatinho.",
    },
  ],
  neededItems: [
    "Ração seca e úmida (sachês) para filhotes e adultos",
    "Areia higiênica (sílica, madeira ou bentonita)",
    "Vermífugos, antipulgas e medicamentos veterinários",
    "Caminhas, mantinhas, arranhadores e caixas de transporte",
  ],
};
