// Edita aqui os teus dados. Tudo o que está entre [parênteses retos] é um campo de exemplo.

export const profile = {
  name: 'Pedro Fernandes',
  firstName: 'Pedro',
  tagline: '[Web and Mobile Development] student_',
  level: '[5]',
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
  { name: 'LINGUAGENS', items: ['[JavaScript]', '[TypeScript]', '[C++]', '[Swift]', ] },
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
  '[JavaScript]', '[TypeScript]', '[C++]', '[Swift]',
  '[React]', '[Angular]', '[Node.js]', '[Express]',
  '[React Native]', '[Flutter]', '[SwiftUI]', '[Jetpack Compose]', '[Figma]', 
  '[Git]', '[GitHub]', '[GitLab]', '[VS Code]', '[Xcode]', '[Postman]',
];

export const offCode = [
  { title: 'Desporto', text: '[Gosto de fazer todos tipos de desporto sendo futsal/futebol o meu preferido!]' },
  { title: 'Música', text: '[Gosto de ouvir uma música e tocar guitarra]' },
  { title: 'Saúde', text: '[Amor ir ao gym]' },
  { title: 'Viagens', text: '[Gosto de viajar e conhecer novos lugares]' },
];

export const contacts = [
  { label: 'GITHUB', value: 'Pedr0Serran0', url: 'https://github.com/Pedr0Serran0' },
  { label: 'EMAIL', value: '[pedrosrfernandes@gmail.com]', url: 'mailto:pedrosrfernandes@gmail.com' as string | undefined },
  { label: 'LINKEDIN', value: '[Pedro Serrano]', url: 'https://www.linkedin.com/in/pedro-serrano-b564771bb' as string | undefined },
];