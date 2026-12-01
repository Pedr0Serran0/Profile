// Edita aqui os teus dados. Tudo o que está entre [parênteses retos] é um campo de exemplo.

export const profile = {
  name: 'Pedro Fernandes',
  firstName: 'Pedro',
  tagline: '[curso] student_',
  level: '[XX]',
  age: '[XX]',
  course: '[curso]',
  school: '[escola]',
  about:
    '[Escreve aqui duas ou três frases sobre ti, o que gostas de construir e o que te move.]',
};

export const stats = [
  { value: '[00]', label: 'MÉDIA', color: 'cyan' },
  { value: '[XX]', label: 'LÍNGUAS', color: 'violet' },
  { value: '[00]', label: 'PROJETOS', color: 'green' },
] as const;

export const skillGroups = [
  { name: 'LINGUAGENS', items: ['[Skill]', '[Skill]', '[Skill]'] },
  { name: 'WEB E MOBILE', items: ['[Skill]', '[Skill]', '[Skill]'] },
  { name: 'FERRAMENTAS', items: ['[Skill]', '[Skill]', '[Skill]'] },
];

export const missions = [
  {
    period: '[MÊS ANO] · [MÊS ANO]',
    role: '[Cargo]',
    company: '[Empresa ou organização]',
    summary: '[Uma linha sobre o que fizeste e a tecnologia que usaste.]',
  },
  {
    period: '[MÊS ANO] · [MÊS ANO]',
    role: '[Cargo]',
    company: '[Empresa ou organização]',
    summary: '[Uma linha sobre o que fizeste e a tecnologia que usaste.]',
  },
];

export const projects = [1, 2, 3, 4, 5].map((n) => ({
  stage: `0${n}`,
  title: '[Nome do projeto]',
  description:
    '[Descrição curta do projeto: o problema, o que construíste e o resultado.]',
  tech: ['[Tech]', '[Tech]', '[Tech]'],
  url: undefined as string | undefined,
}));
