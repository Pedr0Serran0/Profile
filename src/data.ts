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
    '[Sou uma pessoa curiosa, prática e gosto de transformar ideias em coisas reais, especialmente através da tecnologia e do desenvolvimento web e mobile. Gosto de aprender, experimentar e construir projetos que sejam úteis e tenham impacto, e o que me move é a vontade de evoluir, superar desafios e criar algo de que me possa orgulhar.]',
};

export const stats = [
  { value: '[12]', label: 'MÉDIA', color: 'cyan' },
  { value: '[B2]', label: 'INGLÊS', color: 'violet' },
  { value: '[06]', label: 'PROJETOS', color: 'green' },
] as const;

export const skillGroups = [
  { name: 'LINGUAGENS', items: ['[JavaScript]', '[TypeScript]', '[C++]', '[Swift]', ] },
  { name: 'FERRAMENTAS', items: ['[Git]', '[Visual Studio Code]', '[Postman]', '[Xcode]'] },
];

export const missions = [
  {
    period: '[01 2025] · [06 2025]',
    role: '[Estágiario]',
    company: '[Controlar Innovation & Industry]',
    summary: '[Na Controlar, trabalhei na montagem e soldadura de placas eletrónicas (PCB), interpretação de esquemas elétricos e validação/testes de componentes, utilizando multímetro e osciloscópio.]',
  },
  {
    period: '[02 2026] · [06 2026]',
    role: '[Estágiario]',
    company: '[Empresa ou organização]',
    summary: '[Uma linha sobre o que fizeste e a tecnologia que usaste.]',
  },
];

// Um projeto por bloco. Copia um bloco inteiro para acrescentar outro, ou apaga um para tirar.
// `stage` é só o número que aparece (01, 02, ...). `url` é o link do código (ou deixa undefined).
export const projects: {
  stage: string;
  title: string;
  description: string;
  tech: string[];
  url?: string;
}[] = [
  {
    stage: '01',
    title: '[Nome do projeto 1]',
    description: '[Descrição curta do projeto: o problema, o que construíste e o resultado.]',
    tech: ['[Tech]', '[Tech]', '[Tech]'],
    url: undefined,
  },
  {
    stage: '02',
    title: '[Nome do projeto 2]',
    description: '[Descrição curta do projeto: o problema, o que construíste e o resultado.]',
    tech: ['[Tech]', '[Tech]', '[Tech]'],
    url: undefined,
  },
  {
    stage: '03',
    title: '[Nome do projeto 3]',
    description: '[Descrição curta do projeto: o problema, o que construíste e o resultado.]',
    tech: ['[Tech]', '[Tech]', '[Tech]'],
    url: undefined,
  },
  {
    stage: '04',
    title: '[Nome do projeto 4]',
    description: '[Descrição curta do projeto: o problema, o que construíste e o resultado.]',
    tech: ['[Tech]', '[Tech]', '[Tech]'],
    url: undefined,
  },
  {
    stage: '05',
    title: '[Nome do projeto 5]',
    description: '[Descrição curta do projeto: o problema, o que construíste e o resultado.]',
    tech: ['[Tech]', '[Tech]', '[Tech]'],
    url: undefined,
  },
];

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