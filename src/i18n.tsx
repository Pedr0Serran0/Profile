import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import { profile, stats, skillGroups, missions, projects, offCode, contacts } from './data';

export type Lang = 'pt' | 'en';

// ---------------------------------------------------------------------------
// Textos da interface
// ---------------------------------------------------------------------------
export const ui = {
  pt: {
    tabs: ['Início', 'Sobre', 'Experiência', 'Projetos', 'Contacto'],
    portfolio: 'PORTEFÓLIO',
    aboutCta: 'Sobre mim →',
    aboutLabel: '01 · SOBRE MIM',
    intro: (name: string, age: string, course: string, school: string, about: string) =>
      `Olá! Chamo-me ${name}, tenho ${age} anos e estudo Desenvolvimento Web e Dispositivos Móveis(${course}) na ${school}. ${about}`,
    skillTree: 'Skill tree',
    skillA: 'Skill ',
    skillB: 'tree',
    hobbiesLabel: 'HOBBIES',
    hobbiesA: 'Fora do ',
    hobbiesB: 'código',
    expLabel: '02 · EXPERIÊNCIA',
    expA: 'As minhas',
    expB: 'experiências',
    expSub: 'O que já fiz e onde aprendi mais.',
    projLabel: '03 · PROJETOS',
    projPhases: 'FASES',
    projA: 'Projetos em',
    projB: 'destaque',
    projSub: 'Desce para ver cada fase.',
    phase: 'FASE',
    viewCode: 'Ver código ↗',
    contactLabel: '04 · CONTACTO',
    contactA: 'Gostou do que viu?',
    contactB: 'Contacte-me.',
  },
  en: {
    tabs: ['Home', 'About', 'Experience', 'Projects', 'Contact'],
    portfolio: 'PORTFOLIO',
    aboutCta: 'About me →',
    aboutLabel: '01 · ABOUT ME',
    intro: (name: string, age: string, course: string, school: string, about: string) =>
      `Hi! My name is ${name}, I'm ${age} years old and I study Web and Mobile Development(${course}) at ${school}. ${about}`,
    skillTree: 'Skill tree',
    skillA: 'Skill ',
    skillB: 'tree',
    hobbiesLabel: 'HOBBIES',
    hobbiesA: 'Beyond ',
    hobbiesB: 'code',
    expLabel: '02 · EXPERIENCE',
    expA: 'My',
    expB: 'experiences',
    expSub: "What I've done and where I learned the most.",
    projLabel: '03 · PROJECTS',
    projPhases: 'PHASES',
    projA: 'Featured',
    projB: 'projects',
    projSub: 'Scroll to see each phase.',
    phase: 'PHASE',
    viewCode: 'View code ↗',
    contactLabel: '04 · CONTACT',
    contactA: 'Liked what you saw?',
    contactB: 'Get in touch.',
  },
};

// ---------------------------------------------------------------------------
// Conteúdo em inglês (a versão em português vem de data.ts).
// Pela mesma ordem de data.ts. O que faltar aqui aparece em português.
// ---------------------------------------------------------------------------
const en = {
  about:
    "I'm a curious, hands-on person who likes turning ideas into real things, especially through technology and web and mobile development. I enjoy learning, experimenting and building projects that are useful and have an impact. What drives me is the will to grow, overcome challenges and create something I can be proud of.",
  stats: ['AVERAGE', 'ENGLISH', 'PROJECTS'],
  skillGroups: ['LANGUAGES', 'TOOLS'],
  missions: [
    {
      role: 'Intern',
      summary:
        'At Controlar, I worked on assembling and soldering electronic boards (PCB), reading electrical schematics and validating and testing components with a multimeter and an oscilloscope.',
    },
    {
      role: 'Intern',
      company: 'Company or organization',
      summary: 'One line about what you did and the technology you used.',
    },
  ],
  projects: [
    { description: 'Short project description: the problem, what you built and the result.' },
    { description: 'Short project description: the problem, what you built and the result.' },
    { description: 'Short project description: the problem, what you built and the result.' },
    { title: 'Project name 4', description: 'Short project description: the problem, what you built and the result.' },
    { title: 'Project name 5', description: 'Short project description: the problem, what you built and the result.' },
  ] as { title?: string; description?: string }[],
  offCode: [
    {
      title: 'Sports',
      text: 'I enjoy playing different sports, with football and futsal as my favourites. Playing futsal helped me a lot to develop teamwork, communication, discipline and a spirit of mutual help.',
    },
    {
      title: 'Music',
      text: 'Music is an important part of my interests. I like listening to different styles and playing the guitar. This passion helps me develop creativity, focus, patience and personal expression.',
    },
    {
      title: 'Health',
      text: 'I like exercising and going to the gym, and I value physical activity and well-being.',
    },
    {
      title: 'Travel',
      text: 'I love travelling, getting to know new places and discovering different cultures and experiences.',
    },
  ],
};

// Devolve os dados já na língua escolhida (mantém `key` original para as imagens).
function buildContent(lang: Lang) {
  if (lang === 'pt') {
    return {
      profile,
      stats: stats.map((s) => ({ ...s })),
      skillGroups,
      missions,
      projects,
      offCode: offCode.map((o) => ({ ...o, key: o.title })),
      contacts,
    };
  }
  return {
    profile: { ...profile, about: en.about },
    stats: stats.map((s, i) => ({ ...s, label: en.stats[i] ?? s.label })),
    skillGroups: skillGroups.map((g, i) => ({ ...g, name: en.skillGroups[i] ?? g.name })),
    missions: missions.map((m, i) => ({ ...m, ...(en.missions[i] ?? {}) })),
    projects: projects.map((p, i) => ({ ...p, ...(en.projects[i] ?? {}) })),
    offCode: offCode.map((o, i) => ({ ...o, ...(en.offCode[i] ?? {}), key: o.title })),
    contacts,
  };
}

// ---------------------------------------------------------------------------
// Contexto
// ---------------------------------------------------------------------------
type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (typeof ui)['pt'];
  content: ReturnType<typeof buildContent>;
};

const LangContext = createContext<Ctx | null>(null);
const KEY = 'pedro-profile-lang';

function initialLang(): Lang {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(KEY);
      if (saved === 'pt' || saved === 'en') return saved;
    } catch {}
    try {
      if ((window.navigator.language || '').toLowerCase().startsWith('pt')) return 'pt';
      return 'en';
    } catch {}
  }
  return 'pt';
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(KEY, l);
      } catch {}
      try {
        document.documentElement.lang = l;
      } catch {}
    }
  }, []);
  const value = useMemo<Ctx>(
    () => ({ lang, setLang, t: ui[lang] as (typeof ui)['pt'], content: buildContent(lang) }),
    [lang, setLang],
  );
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const c = useContext(LangContext);
  if (!c) throw new Error('useLang fora do LangProvider');
  return c;
}