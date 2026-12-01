// Tout le contenu du site est ici. Chaque texte est [français, anglais].
// Règle : ne rien écrire qui ne soit pas vrai (pas de résultats ni de responsabilités inventés).
export type Lang = 'fr' | 'en';
export type Tx = readonly [string, string];
const t = (fr: string, en: string): Tx => [fr, en];
export const tr = (x: Tx | string, l: Lang) => (typeof x === 'string' ? x : x[l === 'fr' ? 0 : 1]);

export const SITE = {
  name: 'Eya Dahan',
  email: 'eya.dahan.ing@gmail.com',
  linkedin: 'https://www.linkedin.com/in/eya_dahan', // à vérifier
  cv: '/Eya-Dahan-CV.pdf', // fichier dans /public
  photo: '', // ex. '/eya.jpg' (fichier dans /public)
};

export const NAV: [string, Tx][] = [
  ['about', t('À propos', 'About')],
  ['parcours', t('Expériences', 'Experience')],
  ['projets', t('Projets', 'Projects')],
  ['toolkit', t('Toolkit', 'Toolkit')],
  ['contact', t('Contact', 'Contact')],
];

export const UI = {
  theme: t('Thème', 'Theme'),
  status: t('Disponible pour un stage', 'Available for an internship'),
  headline: 'Engineer, learner & creative thinker.',
  tagline: 'An engineer with a curious mind, building intelligent solutions with purpose.',
  lead: t('Cloud Computing et DevOps d’un côté, IA et Machine Learning de l’autre : je relie les deux pour mettre des solutions intelligentes en production.', 'Cloud Computing and DevOps on one side, AI and Machine Learning on the other: I connect them to put intelligent solutions into production.'),
  explore: t('Explorer mon travail', 'Explore my work'),
  cv: t('Télécharger mon CV', 'Download my CV'),
  chapter: t('Chapitre', 'Chapter'),
  aboutTitle: t('Une curiosité qui relie les disciplines', 'A curiosity that connects disciplines'),
  about: t('Issue du cycle ingénieur en Cloud Computing d’ESPRIT (Tunis, 2021–2026), je poursuis aujourd’hui un Master 2 en Intelligence Artificielle et Machine Learning à PSTB (Paris). Curiosité, créativité, apprentissage continu et résolution de problèmes guident mon travail, avec une idée fixe : relier l’IA, le Cloud et le génie logiciel pour construire des solutions qui ont du sens.', 'Coming from the Cloud Computing engineering program at ESPRIT (Tunis, 2021–2026), I am now pursuing a Master 2 in Artificial Intelligence and Machine Learning at PSTB (Paris). Curiosity, creativity, continuous learning and problem-solving guide my work, with one idea: connecting AI, Cloud and software engineering to build solutions that matter.'),
  expTitle: t('Du cloud à l’IA en production', 'From the cloud to AI in production'),
  expLead: t('Trois stages, une même trajectoire : construire le cloud, y déployer une application d’IA, puis industrialiser un modèle. Ouvre chaque étape.', 'Three internships, one trajectory: building the cloud, deploying an AI application on it, then industrializing a model. Open each step.'),
  projTitle: t('Ce que j’ai construit', 'What I built'),
  kitHint: t('Choisis une technologie pour voir où je l’ai utilisée.', 'Pick a technology to see where I used it.'),
  contactTitle: t('Créons quelque chose qui compte.', 'Let’s create something meaningful.'),
  contactLead: t('Un stage en Cloud, DevOps ou IA/MLOps à pourvoir ? Écrivons la suite ensemble.', 'An internship in Cloud, DevOps or AI/MLOps to fill? Let’s write what comes next together.'),
};

export interface Experience { dates: string; org: string; role: Tx; context: Tx; tasks: Tx[]; tech: string[] }
export interface Project { name: Tx | string; kind: Tx; summary: Tx; tech: string[] }

// Du plus ancien au plus récent : c'est l'ordre de l'histoire.
export const EXPERIENCES: Experience[] = [
  { dates: '06/2024 – 08/2024', org: 'Orange Tunisie', role: t('Stage d’immersion : construire un cloud privé', 'Immersion internship: building a private cloud'),
    context: t('Mise en place d’un environnement Cloud privé basé sur OpenStack pour le provisionnement et la gestion des ressources virtualisées.', 'Setting up an OpenStack-based private cloud environment to provision and manage virtualized resources.'),
    tasks: [t('Installation et configuration d’OpenStack en architecture All-in-One', 'OpenStack installation and configuration in an All-in-One architecture'), t('Gestion des projets, utilisateurs et réseaux privés ; images Ubuntu, IP flottantes et règles de sécurité', 'Management of projects, users and private networks; Ubuntu images, floating IPs and security rules'), t('Déploiement et configuration d’instances virtuelles', 'Deployment and configuration of virtual instances')],
    tech: ['OpenStack', 'Ubuntu', 'Linux', 'VMware ESXi', 'SSH'] },
  { dates: '06/2025 – 08/2025', org: 'DataFlow AI', role: t('Stage DevOps / MLOps : déployer une application d’IA', 'DevOps / MLOps internship: deploying an AI application'),
    context: t('Mise en place d’une chaîne MLOps automatisant le déploiement et la supervision d’une application d’IA générative.', 'Building an MLOps chain that automates the deployment and monitoring of a generative AI application.'),
    tasks: [t('Application Python intégrant l’API Groq, conteneurisée avec Docker et déployée sur Kubernetes', 'Python application using the Groq API, containerized with Docker and deployed on Kubernetes'), t('Pipeline CI/CD avec Jenkins, analyse de code avec SonarQube', 'CI/CD pipeline with Jenkins, code analysis with SonarQube'), t('Monitoring avec Prometheus et Grafana', 'Monitoring with Prometheus and Grafana')],
    tech: ['Python', 'Groq API', 'Jenkins', 'Docker', 'Kubernetes', 'SonarQube', 'Prometheus', 'Grafana'] },
  { dates: '01/2026 – 07/2026', org: 'SOPRA HR Software', role: t('PFE : industrialiser un service intelligent de documents', 'Final-year project: industrializing an intelligent document service'),
    context: t('Industrialisation d’un service intelligent de traitement documentaire et d’extraction d’informations sur un Cloud privé.', 'Industrialization of an intelligent document-processing and information-extraction service on a private cloud.'),
    tasks: [t('Préparation des données et entraînement d’un modèle NER avec spaCy, complété par une extraction Regex', 'Data preparation and training of a spaCy NER model, completed by Regex extraction'), t('Pipeline OCR pour les PDF textuels et scannés', 'OCR pipeline for text-based and scanned PDFs'), t('Interface React et API FastAPI ; déploiement sur OpenStack et Kubernetes (K3s) avec suivi des modèles et monitoring', 'React interface and FastAPI API; deployment on OpenStack and Kubernetes (K3s) with model tracking and monitoring')],
    tech: ['Python', 'spaCy', 'Tesseract', 'OpenCV', 'React', 'FastAPI', 'OpenStack', 'K3s', 'Docker', 'MLflow', 'Prometheus', 'Grafana'] },
];

export const PROJECTS: Project[] = [
  { name: t('Traitement intelligent de documents', 'Intelligent document processing'), kind: t('IA / MLOps', 'AI / MLOps'), summary: t('Extraction d’informations dans des PDF textuels et scannés, du modèle NER jusqu’au déploiement sur K3s.', 'Information extraction from text and scanned PDFs, from the NER model to the K3s deployment.'), tech: ['Python', 'spaCy', 'Tesseract', 'OpenCV', 'FastAPI', 'React', 'K3s', 'MLflow'] },
  { name: 'PETOPIA', kind: t('Cloud Native / DevOps', 'Cloud Native / DevOps'), summary: t('Plateforme pour animaux (adoption, vétérinaire virtuel, e-commerce, recommandations IA) sur un cloud privé OpenStack de 7 machines, avec Heat, Kubernetes et Argo CD.', 'Pet platform (adoption, virtual vet, e-commerce, AI recommendations) on a 7-machine OpenStack private cloud, with Heat, Kubernetes and Argo CD.'), tech: ['OpenStack', 'Heat', 'Docker', 'Kubernetes', 'Ingress', 'Argo CD', 'Spring Boot', 'Angular'] },
  { name: 'CuraCloud', kind: t('Génie logiciel', 'Software engineering'), summary: t('Solution médicale web et desktop : patients, rendez-vous, ordonnances, résultats d’analyses, rapports PDF.', 'Web and desktop medical solution: patients, appointments, prescriptions, lab results, PDF reports.'), tech: ['Symfony', 'PHP', 'Java', 'Twig', 'WebSocket'] },
  { name: 'Rech’In', kind: t('C++ / Qt / IoT', 'C++ / Qt / IoT'), summary: t('Application desktop pour digitaliser la gestion d’un laboratoire de recherche, avec fonctions IoT sur Arduino.', 'Desktop app to digitalize research-lab management, with IoT features on Arduino.'), tech: ['C++', 'Qt', 'SQL', 'Arduino', 'IoT'] },
];

export const TOOLKIT: [Tx, string[]][] = [
  [t('IA et Machine Learning', 'AI and Machine Learning'), ['spaCy', 'Tesseract', 'OpenCV', 'Groq API']],
  [t('MLOps', 'MLOps'), ['MLflow', 'Prometheus', 'Grafana']],
  [t('Cloud et DevOps', 'Cloud and DevOps'), ['OpenStack', 'Heat', 'Kubernetes', 'K3s', 'Docker', 'Argo CD', 'Jenkins', 'SonarQube']],
  [t('Développement', 'Software development'), ['Python', 'FastAPI', 'React', 'Angular', 'Spring Boot', 'Symfony', 'C++', 'Qt']],
  [t('Outils', 'Tools'), ['Linux', 'Ubuntu', 'SSH', 'SQL', 'Arduino']],
];
