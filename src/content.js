// Each project has a full-size cover and a matching thumbnail in public/photos.
export const profile = {
  name: 'Karthikeyan A',
  title: 'Full-stack developer',
  email: 'rk.karthiarun@gmail.com',
  github: 'https://github.com/KarthiArun-droid',
  linkedin: 'https://www.linkedin.com/in/karthikeyan-a-794649403',
  location: 'Tiruppur, Tamil Nadu, India',
}

export const projects = [
  {
    id: 'textile-ai',
    name: 'Textile AI',
    field: 'Computer vision',
    categories: ['AI', 'Web'],
    alt: 'Sunlight on orange threads running through a textile loom',
    position: '69%',
    summary: 'Spotting fabric defects on the factory floor.',
    context: 'When an inspector spots a flaw, the next question is whether it keeps happening. I built a tool that connects individual fabric checks to a production dashboard.',
    work: [
      'Trained a YOLO model to locate defects in fabric images and flag them for review.',
      'Recorded inspection results so operators can look back at recurring defects and follow production tasks.',
      'Connected a language model to an assistant for questions about production and troubleshooting.',
    ],
    stack: ['Python', 'YOLO', 'React', 'Next.js', 'TypeScript', 'Recharts'],
    source: profile.github + '/textile-ai-project',
  },
  {
    id: 'estate',
    name: 'Estate Mobile',
    company: 'E3B Tech',
    field: 'Real estate',
    categories: ['Mobile', 'Cloud & security'],
    alt: 'A contemporary home lit from within at dusk',
    position: '72%',
    summary: 'Mobile development for property inspections and live auctions.',
    context: 'At E3B Tech, I worked on the React Native app that buyers and agents use to manage property inspections and follow live auctions.',
    work: [
      'Built property search, map views and inspection booking screens for buyers.',
      'Connected the auction screen to live bid updates and added QR check-in for inspections.',
    ],
    stack: ['React Native', 'Expo', 'WebSockets'],
  },
  {
    id: 'spamtight',
    name: 'SpamTight',
    company: 'E3B Tech',
    field: 'Email security',
    categories: ['Cloud & security'],
    alt: 'A cluster of blue optical fibres against a dark background',
    position: '72%',
    summary: 'Backend development for email security and inbox management.',
    context: 'At E3B Tech, I worked on the backend of SpamTight, an email security platform that helps administrators review suspicious messages.',
    work: [
      'Built APIs for reviewing, restoring and removing flagged messages.',
      'Worked on automated emails and domain authentication.',
    ],
    stack: ['Python', 'Flask', 'AWS'],
  },
  {
    id: 'ott-ff',
    name: 'OTT-FF',
    field: 'Video streaming',
    categories: ['Web', 'Cloud & security'],
    alt: 'A beam of projection light above rows of red cinema seats',
    position: '74%',
    summary: 'A streaming platform with separate services for search and playback.',
    context: 'Searching a catalogue and starting a video place different demands on a server. I split the platform into services so each part can handle its own workload.',
    work: [
      'Routed sign-in, catalogue and playback requests through one API gateway.',
      'Cached video metadata and search results in Redis to reduce repeat database queries.',
      'Generated signed playback links and integrated adaptive streaming with HLS.js.',
    ],
    stack: ['Go', 'React', 'TypeScript', 'Redis', 'PostgreSQL', 'MongoDB', 'HLS.js', 'Docker Compose'],
    source: profile.github + '/ott-ff',
  },
  {
    id: 'studio',
    name: 'Certificate Studio',
    field: 'Design tools',
    categories: ['Web'],
    alt: 'A gold fountain pen and a green wax seal on handmade stationery',
    position: '69%',
    summary: 'Designing one certificate and personalising a whole batch.',
    context: 'Making a certificate for every name in a spreadsheet is repetitive. I built a browser editor that uses a single layout to generate a personalised file for each recipient.',
    work: [
      'Created a live canvas preview for placing and adjusting text and design elements.',
      'Mapped columns from CSV files to fields in the certificate template.',
      'Generated PDF and PNG files in the browser so recipient data stays on the device.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Canvas API', 'jsPDF'],
  },
]

export const skills = [
  ['Backend & data', 'Python, Django, Flask, FastAPI, Go, REST APIs, WebSockets, PostgreSQL, MongoDB and Redis'],
  ['Web & mobile', 'React, Next.js, TypeScript, React Native, Expo and Tailwind CSS'],
  ['Cloud & security', 'AWS, Docker, VPCs, TLS, role-based access control, SPF, DKIM and DMARC'],
  ['AI & automation', 'Computer vision, YOLO, language model integration, GitHub Actions and CI/CD'],
  ['Systems analysis', 'Requirements gathering, API and database design, process mapping and system architecture'],
]

export const certifications = [
  {
    id: 'cisco-cybersecurity',
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
  },
  {
    id: 'tech-mahindra-cybersecurity',
    name: 'Cybersecurity',
    issuer: 'Tech Mahindra Foundation × Skill India Digital Hub',
  },
]
