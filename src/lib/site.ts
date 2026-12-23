export const SITE = {
  name: '365 Notícias',
  url: 'https://365noticias.com.br',
  description:
    'Notícias todos os dias: Brasil, economia do dia a dia, negócios, tecnologia, cidades, saúde, educação, esporte e cultura — com clareza, contexto e utilidade.',
};

export const EDITORIAS = [
  { slug: 'brasil', nome: 'Brasil', descricao: 'Fatos nacionais de interesse público, governo, Congresso e Judiciário.' },
  { slug: 'economia', nome: 'Economia', descricao: 'Inflação, juros, emprego, impostos, benefícios e preços.' },
  { slug: 'negocios', nome: 'Negócios', descricao: 'Empresas, empreendedorismo, comércio e indústria.' },
  { slug: 'tecnologia', nome: 'Tecnologia', descricao: 'Internet, inteligência artificial, aplicativos e segurança digital.' },
  { slug: 'cidades', nome: 'Cidades', descricao: 'Serviços públicos, transporte, obras e fatos locais de relevância nacional.' },
  { slug: 'saude-educacao', nome: 'Saúde e Educação', descricao: 'Campanhas oficiais, calendários, regras e serviços.' },
  { slug: 'esporte-cultura', nome: 'Esporte e Cultura', descricao: 'Fatos de grande repercussão nacional.' },
  { slug: 'curiosidades', nome: 'Curiosidades', descricao: 'Histórias, origens e fatos surpreendentes — sempre com fonte.' },
] as const;

export type EditoriaSlug = (typeof EDITORIAS)[number]['slug'];

export const editoriaNome = (slug: string) =>
  EDITORIAS.find((e) => e.slug === slug)?.nome ?? slug;

export const AUTORES: Record<string, { nome: string; bio: string }> = {
  redacao: {
    nome: 'Redação 365 Notícias',
    bio: 'Equipe de redação do 365 Notícias, responsável pela apuração e publicação das matérias do portal a partir de fontes oficiais e agências de notícias.',
  },
};

export const fmtData = (d: Date) =>
  new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo',
  }).format(d);
