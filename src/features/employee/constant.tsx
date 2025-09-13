import { Project, Certification, EducationItem } from './type';

type NavLink = {
  label: string;
  href: string; // anchor id or external
};

export type ProfileData = {
  name: string;
  title: string;
  paragraphs: string[];
};

export type ContactItem = {
  label: string;
  href: string;
  ariaLabel?: string;
  openInNewTab?: boolean;
};

export type AnimationSettings = {
  revealDuration: number;
  revealStagger: number;
  cardDuration: number;
};

export const profile: ProfileData = {
  name: 'Dinesh Kumar D',
  title: 'Full-Stack-Developer',
  paragraphs: [
    'As a full-stack-developer, I specialize in creating robust web applications .',
    'I have completed several certifications and projects to acquire the knowledge up to date.'
  ]
};

export const navLinks: NavLink[] = [
  { label: 'Projects', href: '#projectspace' },
  { label: 'Certifications', href: '#certification' },
  { label: 'Education', href: '#edu' },
  { label: 'Contact', href: '#contact' }
];

/* ------- Mini Projects (carousel 1) ------- */
export const miniProjects: Project[] = [
  {
    title: 'Travel agency booking page',
    description: 'Static booking UI made with HTML/CSS (Bootstrap).',
    image: '/images/travel agency project.jpeg',
    link: 'https://dineshkumar-ddk.github.io/TravelAgency/',
    tags: ['mini'],
  },
  {
    title: 'Netflix login page Clone',
    description: 'Replica of Netflix login UI using HTML/CSS.',
    image: '/images/netflixclone.jpeg',
    link: 'https://dineshkumar-ddk.github.io/NetflixLoginclonerepo/',
    tags: ['mini'],
  },
  {
    title: 'Cocktail landing (Mojito)',
    description:
      'Animated tropical-themed landing page built with GSAP and pure CSS/HTML.',
    image: '/images/Mojito.png',
    link: 'https://gsa-pproject.vercel.app/',
    tags: ['mini'],
  },
];

/* ------- Complete Projects (carousel 2) ------- */
export const completeProjects: Project[] = [
  {
    title: 'Full-Stack CRUD Application',
    description:
      'React front-end + Node/Express backend — complete CRUD for student registration with MUI.',
    image: '/images/Studentmanagement.png',
    link: 'https://student-register-crud.vercel.app/',
    tags: ['complete'],
  },
  {
    title: 'Bill Pay (Work: Gove Enterprises)',
    description:
      'Payment & violation flows with optimized API calls, reusable components and better performance.',
    image: '/images/billpay-placeholder.png', // add placeholder image in /public/images
    // no external link (internal/company). leave undefined or point to '#'
    tags: ['complete'],
  },
  {
    title: 'PerkPal (Work: Gove Enterprises)',
    description:
      'CRM interfaces for bookings/guest data — CRUD flows and optimized API interactions.',
    image: '/images/perkpal-placeholder.png',
    tags: ['complete'],
  },
];

/** Certifications (images + descriptive text) */
export const certifications: Certification[] = [
  {
    image: '/images/ARTIFICIAL INTELLIGENCE (AI)/1.jpg',
    text:
      'I have meticulously selected each course to ensure a profound comprehension of the fundamental concepts and principles essential to my professional growth.'
  },
  {
    image: '/images/ARTIFICIAL INTELLIGENCE (AI)/2.jpg',
    text:
      'During my enrollment in the HDCA program at BSS, I gained a strong foundation in computer science fundamentals. This course provided me with a comprehensive understanding of essential concepts and principles. Additionally, I focused on honing my skills in PostgreSQL, a widely used database management system, to enhance my expertise in this critical area of software development.'
  }
];

/** Education entries */
export const education: EducationItem[] = [
  {
    title: 'Bachelor of Engineering (ECE)',
    subtitle: 'Graduated in 2020 with a CGPA of 7.15',
    details: 'Studied in Veltech HighTech Engineering College'
  },
  {
    title: 'HSC',
    subtitle: 'BIO-MATHS, 2015-2016',
    details: 'Raja National Matric Higher Secondary School'
  },
  {
    title: 'SSLC',
    subtitle: 'General Studies, 2013-2014',
    details: 'Raja National Matric Higher Secondary School'
  }
];

export const experiences: any= [
  {
    company: 'Gove Enterprises',
    role: 'Software Engineer',
    location: 'Chrompet, Tamil Nadu',
    startDate: 'Dec 2023',
    endDate: null,
    bullets: [
      'Converted Figma designs into responsive, accessible React.js/Next.js interfaces using MUI.',
      'Built reusable UI components and enforced consistent design/UX across features.',
      'Integrated and consumed REST APIs; collaborated with backend teams to validate contracts.',
      'Optimized global state and API usage to reduce redundant network requests by ~20%.',
      'Participated in Agile ceremonies and conducted PR reviews, mentoring junior developers.',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'MUI', 'SQL', 'REST'],
  },
];

/* small helper */
export const projectPlaceholders = {
  billpay: '/images/billpay-placeholder.png',
  perkpal: '/images/perkpal-placeholder.png',
};

/** Contact links (used in footer) */
export const contacts: ContactItem[] = [
  {
    label: 'gmail',
    href: 'mailto:dinesh.dhamotharann@gmail.com',
    ariaLabel: 'Send email to Dinesh',
    openInNewTab: false
  },
  {
    label: 'Github',
    href: 'https://github.com/Dineshkumar-DDK',
    ariaLabel: 'Visit Github profile',
    openInNewTab: true
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/dineshkumardhamotharan/',
    ariaLabel: 'Visit LinkedIn profile',
    openInNewTab: true
  }
];

/** Misc / UI text */
export const footerHeading = "Let's Keep in Touch!";
export const backToTopLabel = 'up';

/** Helpful list of image paths used in the feature (for quick validation) */
export const imagePaths = [
  '/images/travel agency project.jpeg',
  '/images/netflixclone.jpeg',
  '/images/Mojito.png',
  '/images/Studentmanagement.png',
  '/images/ARTIFICIAL INTELLIGENCE (AI)/1.jpg',
  '/images/ARTIFICIAL INTELLIGENCE (AI)/2.jpg',
  '/images/sharon-mccutcheon-unsplash.jpg'
];

/** Default animation settings for GSAP timelines (you can import these and reuse) */
export const animationSettings: AnimationSettings = {
  revealDuration: 0.8,
  revealStagger: 0.12,
  cardDuration: 0.6
};