// Edita aqui os teus dados. Tudo o que está entre [parênteses retos] é um campo de exemplo.

export const profile = {
  name: 'Pedro Fernandes',
  firstName: 'Pedro',
  tagline: '[DWDM] student_',
  level: '[XX]',
  age: '[19]',
  course: '[DWDM]',
  school: '[ESTG]',
  about:
    '[Escreve aqui duas ou três frases sobre ti, o que gostas de construir e o que te move.]',
};

export const stats = [
  { value: '[12]', label: 'MÉDIA', color: 'cyan' },
  { value: '[04]', label: 'LÍNGUAS', color: 'violet' },
  { value: '[06]', label: 'PROJETOS', color: 'green' },
] as const;

export const skillGroups = [
  { name: 'LINGUAGENS', items: ['[JavaScript]', '[TypeScript]', '[C++]', '[Swift]',] },
  { name: 'WEB E MOBILE', items: ['[React]', '[Native]', '[Figma]'] },
  { name: 'FERRAMENTAS', items: ['[Git]', '[Visual Studio Code]', '[Postman]', '[Xcode]'] },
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

export const techStrip = [
  '[Tech]', '[Tech]', '[Tech]', '[Tech]', '[Tech]',
  '[Tech]', '[Tech]', '[Tech]', '[Tech]', '[Tech]',
];

export const offCode = [
  { title: '[Interesse]', text: '[Uma frase sobre o que fazes quando não estás a programar.]' },
  { title: '[Interesse]', text: '[Uma frase sobre o que fazes quando não estás a programar.]' },
  { title: '[Interesse]', text: '[Uma frase sobre o que fazes quando não estás a programar.]' },
];

export const contacts = [
  { label: 'GITHUB', value: 'Pedr0Serran0', url: 'https://github.com/Pedr0Serran0' },
  { label: 'EMAIL', value: '[pedrosrfernandes@gmail.com]', url: 'mailto:pedrosrfernandes@gmail.com' as string | undefined },
  { label: 'LINKEDIN', value: '[Pedro Serrano]', url: 'https://www.linkedin.com/in/pedro-serrano-b564771bb' as string | undefined },
];