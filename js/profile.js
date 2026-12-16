/*
 * ============================================================================
 * YOUR PROFILE — EDIT THIS FILE TO CHANGE THE WHOLE WEBSITE
 * ============================================================================
 *
 * This is the only file you need to touch to change the site.
 * Everything on the page comes from the object below: name, text, links,
 * tools, cards, timeline, colours and the footer.
 *
 * How to edit:
 * - Text values are plain strings.
 * - "icon" is the name of a symbol in assets/icons.svg. Available names:
 *   intellij, vscode, canva, discord, discordjs, audacity, unity, blender,
 *   capcut, mail, chev
 *   For a new icon, add a <symbol id="i-yourname"> to assets/icons.svg
 *   and use "yourname" here. The tool tile colour comes from the class
 *   .k-yourname in css/style.css.
 * - "external: true" opens the link in a new tab.
 * - You can add or remove items in any list. Empty lists are fine.
 *
 * After you save this file, reload the page. No build step is needed.
 */

window.PROFILE = {

  /* --------------------------------------------------------------------
     Site: browser tab title, logo text, theme colours
     -------------------------------------------------------------------- */
  site: {
    title: 'Aegis — mescomputer',
    brand: 'mescomputer',          // text of the logo button in the taskbar
    themes: [                      // one is picked at random on each visit
      { d: '#1d7f7a', b: '#0a4f4b' },
      { d: '#2b4c9b', b: '#14275a' },
      { d: '#7a3b8f', b: '#451a57' },
      { d: '#2f7d4a', b: '#174a2b' },
      { d: '#b4532a', b: '#6e2a10' },
      { d: '#4b5d6e', b: '#26323d' }
    ]
  },

  /* --------------------------------------------------------------------
     Taskbar links. "id" must match a section id on the page:
     tools, mod, roles, contact, about
     -------------------------------------------------------------------- */
  nav: [
    { id: 'tools',   label: 'Tools' },
    { id: 'mod',     label: 'Communities' },
    { id: 'roles',   label: 'Roles' },
    { id: 'contact', label: 'Contact' },
    { id: 'about',   label: 'About' }
  ],

  /* --------------------------------------------------------------------
     Hero: the first window
     -------------------------------------------------------------------- */
  hero: {
    windowTitle: 'Aegis — mescomputer',
    name: 'Aegis',
    handle: '@mescomputer',
    description: "In my free time I write code, help keep a few Discord communities running smoothly, and build bots on the side. No grand plan here, I just try to do the things I'm working on properly.",
    buttons: [
      {
        label: 'Send Email',
        href: 'mailto:aeroxdevs@gmail.com',
        icon: 'mail',
        primary: true
      },
      {
        label: 'Discord',
        href: 'https://discord.com/users/1124248109472550993',
        icon: 'discord',
        external: true
      }
    ],
    // Small "year / thing" list on the right side of the hero window.
    facts: [
      { year: '2020', text: '.bat files' },
      { year: '2023', text: 'Python' },
      { year: '2024', text: 'Discord Mod' },
      { year: '2025', text: 'Bot dev' },
      { year: 'Now',  text: 'Real life' }
    ],
    statusBar: 'Developer · Community'
  },

  /* --------------------------------------------------------------------
     Tools section (#tools)
     -------------------------------------------------------------------- */
  tools: {
    title: 'Tools I Use',
    items: [
      { name: 'IntelliJ IDEA', kind: 'IDE', href: 'https://www.jetbrains.com/idea/', icon: 'intellij', external: true },
      { name: 'VS Code', kind: 'Editor', href: 'https://code.visualstudio.com/', icon: 'vscode', external: true },
      { name: 'Canva', kind: 'Design', href: 'https://www.canva.com/', icon: 'canva', external: true },
      { name: 'CapCut', kind: 'Video', href: 'https://www.capcut.com/', icon: 'capcut', external: true },
      { name: 'Discord', kind: 'Chat', href: 'https://discord.com/', icon: 'discord', external: true },
      { name: 'discord.js', kind: 'Bot Dev', href: 'https://discord.js.org/', icon: 'discordjs', external: true },
      { name: 'Audacity', kind: 'Audio', href: 'https://www.audacityteam.org/', icon: 'audacity', external: true },
      { name: 'Unity', kind: 'Game', href: 'https://unity.com/', icon: 'unity', external: true },
      { name: 'Blender', kind: '3D', href: 'https://www.blender.org/', icon: 'blender', external: true }
    ]
  },

  /* --------------------------------------------------------------------
     Communities section (#mod). Two cards per row.
     "badge" is the red label. "quote" is optional.
     -------------------------------------------------------------------- */
  communities: {
    title: 'Communities I Left',
    items: [
      {
        badge: 'Kicked',
        name: 'Lord Enzel',
        text: 'Kicked in early 2026. The server had lost its activity and I broke the rules.'
      },
      {
        badge: 'Kicked',
        name: 'libertyy',
        text: 'I moved up to senior management in early 2026. Late in 2026 the server shut down first, and when it reopened I was kicked.',
        quote: "Some paths just don't go that way."
      }
    ]
  },

  /* --------------------------------------------------------------------
     Roles section (#roles). "pill" is the small tag. "link" is optional.
     -------------------------------------------------------------------- */
  roles: {
    title: 'What I Do',
    items: [
      {
        pill: 'Developer',
        title: 'Code Development',
        text: 'Writing my own projects, building tools and small applications. Continuously learning and growing with each project.'
      },
      {
        pill: 'Moderator',
        title: 'Discord Moderation',
        text: "I have staff roles on a few smaller Discord servers, keeping things in order and helping out where needed. Not looking for a big community partnership right now, but I'm still writing bots on the side."
      },
      {
        pill: 'Partner',
        title: 'Supercell Level 2 Partner',
        text: 'For details, follow the link below.',
        link: {
          label: 'creators.supercell.com',
          href: 'https://creators.supercell.com/',
          external: true
        }
      }
    ]
  },

  /* --------------------------------------------------------------------
     Contact section (#contact). Big buttons with an icon.
     "value" can be a link text or a short note.
     -------------------------------------------------------------------- */
  contact: {
    title: 'Contact',
    items: [
      {
        label: 'Email',
        value: 'aeroxdevs@gmail.com',
        href: 'mailto:aeroxdevs@gmail.com',
        icon: 'mail'
      },
      {
        label: 'Discord',
        value: 'Open my profile',
        href: 'https://discord.com/users/1124248109472550993',
        icon: 'discord',
        external: true
      }
    ]
  },

  /* --------------------------------------------------------------------
     About section (#about). "timeline" shows when "Read more" is clicked.
     Set "now: true" on one item to highlight it.
     -------------------------------------------------------------------- */
  about: {
    title: 'About Me',
    intro: "I'm Aegis. The name mescomputer came about in 2018 when a friend started calling me that. It's been a small journey from simple .bat files to Python and Discord bots.",
    moreLabel: 'Read more',
    lessLabel: 'Show less',
    timeline: [
      { year: '2018', text: 'The name mescomputer was born' },
      { year: '2020', text: 'Started .bat files in the pandemic' },
      { year: '2023', text: 'Got introduced to Python' },
      { year: 'Mid 2024', text: 'Discord moderation' },
      { year: 'Early 2025', text: 'Focused on Discord bots' },
      { year: 'Oct 2025', text: 'Launched this website' },
      { year: 'Now', text: 'Focusing more on real life', now: true }
    ]
  },

  /* --------------------------------------------------------------------
     Footer status bar
     -------------------------------------------------------------------- */
  footer: '© 2026 Aegis · mescomputer'
};
