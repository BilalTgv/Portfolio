export const translations = {
  en: {
    langPrompt: {
      bootLine: 'no language preference found on this device.',
      prompt: 'select input language:',
      optionEn: 'English',
      optionDe: 'Deutsch (German)',
      hint: "type 1 or 2, or click, then press enter",
      placeholder: 'select a language…',
    },
    terminalBar: {
      placeholder: "type a command — try 'help'",
      help: "commands: start · about · projects · showcase · skills · contact · lang · clear",
      notFound: (cmd) => `command not found: ${cmd}  (try "help")`,
      langUsage: 'usage: lang [en|de]',
      langSet: (l) => `language set to ${l === 'de' ? 'Deutsch' : 'English'}`,
    },
    hero: {
      bootLines: [
        'loading profile…              [ok]',
        'checking dependencies…        [ok]',
        'mounting projects/…           [ok]',
        'starting session as guest…    [ok]',
      ],
      role: 'software developer',
      roleSuffix: '- building things that (mostly) work',
      desc: "I enjoy working across both frontend and backend - backed by PHP, C#, and SQL, with a soft spot for clean OOP design.",
      github: 'github',
      email: 'email',
      linkedin: 'linkedin',
    },
    about: {
      command: 'cat about.md',
      p1: "I'm an apprentice at ibis acam, where I'm gaining hands-on project experience with PHP, C#, OOP, and SQL. What interests me most is writing clean, structured code without losing track of things as projects grow.",
      p2: "At vocational school, I'm currently working on a year-long project: a VR application built with Unity and Godot for electricians. My main focus is 3D modeling - from the first concept to the finished model in the virtual environment.",
    },
    projects: {
      command: 'ls -la projects/',
      moreAt: 'more at',
      live: 'live ↗',
      items: {

        'PixelWatcher':
          'A program that lets you watches pixels, that trigger hotkeys when the pixel changes color.',
        'compareitWIP':
          'A Work-In-Progress Project of a small program that lets you select 2 folders to compare or sync them.',
      },
    },
    showcase: {
      command: './showcase.mp4',
      desc: 'This is my contribution to the school project for the VR environment. All models were built and animated entirely by hand, without any AI.',
      play: 'play',
      pause: 'pause',
      mute: 'mute',
      unmute: 'unmute',
      fullscreen: 'fullscreen',
    },
    skills: {
      command: 'cat skills.json',
    },
    contact: {
      command: './contact.sh',
      intro:
        'Open to internships, collaborations, and interesting problems. Fastest way to reach me is email.',
      email: 'email',
      github: 'github',
      linkedin: 'linkedin',
    },
    footer: {
      builtWith: 'built with react + vite',
    },
  },

  de: {
    langPrompt: {
      bootLine: 'keine Sprachpräferenz auf diesem Gerät gefunden.',
      prompt: 'Eingabesprache wählen:',
      optionEn: 'Englisch',
      optionDe: 'Deutsch',
      hint: 'tippe 1 oder 2, oder klicke, dann Enter drücken',
      placeholder: 'Sprache auswählen…',
    },
    terminalBar: {
      placeholder: "Befehl eingeben — versuch's mit 'help'",
      help: 'Befehle: start · about · projects · showcase · skills · contact · lang · clear',
      notFound: (cmd) => `Befehl nicht gefunden: ${cmd}  (versuch "help")`,
      langUsage: 'Verwendung: lang [en|de]',
      langSet: (l) => `Sprache auf ${l === 'de' ? 'Deutsch' : 'Englisch'} gesetzt`,
    },
    hero: {
      bootLines: [
        'lade Profil…                  [ok]',
        'prüfe Abhängigkeiten…         [ok]',
        'binde projects/ ein…          [ok]',
        'starte Sitzung als guest…     [ok]',
      ],
      role: 'Softwareentwickler',
      roleSuffix: '- ich baue Dinge, die (meistens) funktionieren',
      desc: 'Baue gerne sowohl Frontend als auch Backend - mit PHP, C# und SQL im Rücken und einem Faible für sauberes OOP-Design.',
      github: 'github',
      email: 'email',
      linkedin: 'linkedin',
    },
    about: {
      command: 'cat about.md',
      p1: 'Ich bin Lehrling bei der ibis acam und sammle dort praktische Projekterfahrung mit PHP, C#, OOP und SQL. Mich interessiert vor allem, wie man sauberen, strukturierten Code schreibt, ohne bei größeren Projekten den Überblick zu verlieren.',
      p2: 'In der Berufsschule arbeite ich aktuell an einem Ganzjahresprojekt: einer VR-Anwendung mit Unity und Godot für Elektriker. Mein Arbeitsschwerpunkt liegt dabei im 3D-Modelling von der ersten Idee bis zum fertigen Modell in der virtuellen Umgebung.',
    },
    projects: {
      command: 'ls -la projects/',
      moreAt: 'mehr auf',
      live: 'live ↗',
      items: {
        'PixelWatcher':
          'Ein Tool, das bestimmte Pixel auf dem Bildschirm überwacht und Hotkeys auslöst, sobald sich deren Farbe ändert.',
        'compareitWIP':
          'Ein Work-in-Progress-Projekt eines kleinen Programms, mit dem man zwei Ordner zum Vergleichen oder Synchronisieren auswählen kann.',
      },
    },
    showcase: {
      command: './showcase.mp4',
      desc: 'Hier sehen Sie meinen Beitrag zum Schulprojekt für die VR-Umgebung. Alle Modelle wurden zu 100 % eigenhändig erstellt und animiert, ganz ohne KI.',
      play: 'abspielen',
      pause: 'pause',
      mute: 'stumm',
      unmute: 'ton an',
      fullscreen: 'vollbild',
    },
    skills: {
      command: 'cat skills.json',
    },
    contact: {
      command: './contact.sh',
      intro:
        'Offen für Praktika, Kooperationen und interessante Probleme. Am schnellsten erreichst du mich per E-Mail.',
      email: 'email',
      github: 'github',
      linkedin: 'linkedin',
    },
    footer: {
      builtWith: 'gebaut mit react + vite',
    },
  },
}
