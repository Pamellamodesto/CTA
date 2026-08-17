

const OFFICE = {
  shortName: "CTA",
  fullName: "Costa, Teodósio & Andrade",
  suffix: "Advogados",
  // [PLACEHOLDER] — número de registro / dado institucional (ex.: OAB/UF nº)
  registrationInfo: "[OAB / INFORMAÇÃO INSTITUCIONAL]",
  foundingYear: null // [PLACEHOLDER] — ano de fundação, se aplicável
};


const PRACTICE_AREAS = [
  {
    number: "01",
    title: "Direito Empresarial",
    description:
      "Estruturação societária, contratos e assessoria estratégica para decisões de negócio.",
    question:
      "Meu sócio quer sair da empresa. Como ficam as quotas e as responsabilidades?"
  },
  {
    number: "02",
    title: "Direito Civil",
    description:
      "Defesa de direitos e interesses em relações contratuais, obrigacionais e patrimoniais.",
    question:
      "A outra parte descumpriu o contrato. O que posso fazer?"
  },
  {
    number: "03",
    title: "Direito Trabalhista",
    description:
      "Atuação consultiva e contenciosa em relações de trabalho, para empresas e pessoas físicas.",
    question:
      "Minha empresa recebeu uma reclamação trabalhista. Como devo agir?"
  },
  {
    number: "04",
    title: "Direito Previdenciário",
    description:
      "Orientação técnica e representação em questões relacionadas a benefícios e aposentadoria.",
    question:
      "Meu benefício foi negado pelo INSS. Ainda posso recorrer?"
  },
  {
    number: "05",
    title: "Direito Imobiliário",
    description:
      "Segurança jurídica em transações, regularizações e disputas envolvendo bens imóveis.",
    question:
      "Comprei um imóvel e descobri uma irregularidade. Quais são meus direitos?"
  },
  {
    number: "06",
    title: "Família e Sucessões",
    description:
      "Condução discreta e cuidadosa de questões familiares, patrimoniais e sucessórias.",
    question:
      "Como ficam a guarda, a pensão e a divisão dos bens após a separação?"
  }
];


const LAWYERS = [
  {
    id: "socio-01",
    name: "DRA. ANA KARLA",
    role: "[CARGO]",
    specialty: "OAB/PB 19.331",
    image: "images/DR. ANA.PNG"
  },
  {
    id: "socio-02",
    name: "DRA. MELLVILLY CAVALCANTI",
    role: "[CARGO]",
    specialty: "OAB/PB 34.174",
    image: "images/DR MEL.PNG"
  },
  {
    id: "socio-03",
    name: "DR. WELLINTON TEODOSIO",
    role: "[CARGO]",
    specialty: "OAB/PB 28.818",
    image: "images/weel.png"
  }
];

const METRICS = [
  { value: "+1000", label: "CLIENTES ATENDIDOS" },
  { value: "+40", label: "EMPRESAS ASSOCIADAS" },
  { value: "95%", label: "ÍNDICE DE SATISFAÇÃO" },
  { value: "+500", label: "PROCESSOS CONCLÚIDOS" }
];


const CONTACTS = {
  whatsappNumber: "5583988276520", 
  whatsappDisplay: "83 98827-6520",
  email: "[E-MAIL]",
  address: "Av. Pres. Epitácio Pessoa, 1251 - Estados, João Pessoa - PB, 58030-901",
  hours: "[HORÁRIO DE ATENDIMENTO]",
  instagram: "https://www.instagram.com/cta_advogados/", 
  linkedin: "#"
};

// Exposto globalmente para uso em main.js (sem bundler)
window.CTA_DATA = { OFFICE, PRACTICE_AREAS, LAWYERS, METRICS, CONTACTS };
