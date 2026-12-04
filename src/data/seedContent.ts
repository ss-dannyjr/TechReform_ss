import {
  ArticleItem,
  ProgrammeItem,
  ProjectItem,
  SiteContactSettings,
} from '../types/cms';

export const HERO_IMAGE = '/src/assets/images/hero_tech_innovators_1796411512814.jpg';

export const DEFAULT_CONTACT_SETTINGS: SiteContactSettings = {
  id: 'contact',
  officialEmail: '[Insert official organisational email]',
  officialPhone: '[Insert official organisational telephone]',
  officeLocation: 'Juba, South Sudan (Base / Initial Focus)',
  isPlaceholderContact: true,
  socialLinks: {
    facebook: '',
    linkedin: '',
    youtube: '',
    x: '',
  },
};

export const FOUNDER_MESSAGE_PARAGRAPHS = [
  'Technology is changing how people learn, work, communicate and solve problems. Yet access to these opportunities is not equal. Many young people and communities still face barriers to digital knowledge, practical experience, equipment and guidance.',
  "I believe South Sudan's digital future must be shaped by South Sudanese people. We need to invest in the skills, confidence and creativity of our students, teachers, young people and institutions. We must move beyond simply consuming technology and create opportunities for people to understand, develop and maintain solutions that respond to local needs.",
  'TechReform South Sudan is being established around this belief. Our ambition is to work with schools, communities, institutions and partners to make technology education more practical, innovation more accessible and digital transformation more inclusive.',
  'We know that meaningful change takes time, commitment and collaboration. We therefore intend to begin with focused, achievable programmes, learn from implementation, report honestly on our progress and grow through trusted partnerships.',
  'I invite educators, young people, institutions, development partners and technology professionals to contribute their knowledge, time and resources to this shared ambition.',
];

export const SEED_PROGRAMMES: ProgrammeItem[] = [
  {
    id: 'prog-digital-literacy',
    order: 1,
    title: 'Digital Literacy and ICT Education',
    shortDescription:
      'Computer fundamentals, file management, productivity tools, internet skills and digital safety.',
    overview:
      'Aligned with the TechReform Education area, this proposed programme equips secondary students, youth, and community learners with foundational computer skills, digital safety, productivity tools, and responsible internet use—helping learners transition from passive device exposure to confident daily use.',
    objectives: [
      'Build practical competence in computer fundamentals, file management, and productivity tools.',
      'Develop responsible internet literacy, digital safety awareness, and online judgement.',
      'Create practical learning resources adapted to local school and community conditions.',
    ],
    targetBeneficiaries:
      'Secondary school students, out-of-school youth, and beginner community learners in Juba.',
    keyActivities: [
      'Guided practical sessions on computer fundamentals and productivity software',
      'Digital safety, privacy, and responsible technology use workshops',
      'Hands-on keyboarding, document preparation, and structured exercises',
      'Baseline and post-session skill progression checks',
    ],
    expectedOutcomes: [
      'Digital confidence using computers and everyday productivity tools',
      'Practical readiness for further STEM clubs, study, and workplace tasks',
      'Greater awareness of safe and responsible digital citizenship',
    ],
    ctaLabel: 'Support Digital Literacy',
    imageUrl: '/src/assets/images/programme_digital_literacy_1796411513322.jpg',
  },
  {
    id: 'prog-school-tech-clubs',
    order: 2,
    title: 'TechReform School Technology Clubs Network',
    shortDescription:
      'Proposed flagship school-based initiative establishing dedicated Technology Clubs in partner schools across South Sudan.',
    overview:
      'Rather than limiting engagement to occasional workshops, the TechReform School Technology Clubs Network is designed to build an ongoing presence in partner schools. Each participating school hosts a club with a staff liaison, student club leadership, and a screened, dedicated mentor guiding regular practical learning.',
    objectives: [
      'Establish continuing school-based hubs for practical technology learning and experimentation.',
      'Encourage student leadership through elected or appointed club officers and project leads.',
      'Maintain Club Progress Portfolios documenting attendance, projects, and student reflections.',
    ],
    targetBeneficiaries:
      'Upper primary and secondary school students, alongside nominated school staff liaisons.',
    keyActivities: [
      'School partnership onboarding and teacher/staff liaison coordination',
      'Screened mentor placement subject to safeguarding and school approval',
      'Weekly structured practical club sessions and peer-to-peer learning',
      'Maintenance of a Club Progress Portfolio for each participating school',
    ],
    expectedOutcomes: [
      'Sustained student engagement between workshops across the school calendar',
      'Stronger student initiative, teamwork, and documented project portfolios',
      'Local advocates for practical technology education within school communities',
    ],
    ctaLabel: 'Partner With a School',
    imageUrl: '/src/assets/images/hero_tech_innovators_1796411512814.jpg',
  },
  {
    id: 'prog-robotics-iot',
    order: 3,
    title: 'Robotics, Electronics and Internet of Things (IoT)',
    shortDescription:
      'Hands-on learning in circuits, sensors, microcontrollers, smart systems, robotics and automation.',
    overview:
      'Aligned with TechReform Innovation, this track introduces students to low-voltage electronics, breadboards, sensors, microcontrollers, and guided robotics builds. Learners connect science theory with real physical problem-solving using safe equipment and age-appropriate methods.',
    objectives: [
      'Demystify circuits, sensors, microcontrollers, and basic control systems.',
      'Guide students through low-voltage practical builds and basic automation concepts.',
      'Encourage youth-led problem-solving for school and local community needs.',
    ],
    targetBeneficiaries:
      'Secondary school club members, STEM students, and aspiring youth makers in Juba.',
    keyActivities: [
      'Beginner-friendly introductory IoT workshops using safe, low-voltage kits',
      'Hands-on circuit assembly with sensors, actuators, and microcontrollers',
      'Guided robotics builds and control logic troubleshooting',
      'Student prototype demonstrations and peer review sessions',
    ],
    expectedOutcomes: [
      'Practical skills assembling and testing basic electronics and sensor prototypes',
      'Increased confidence connecting physics and logic to local challenges',
      'Reusable hardware kit stewardship within partner clubs',
    ],
    ctaLabel: 'Sponsor IoT & Robotics Kits',
    imageUrl: '/src/assets/images/programme_robotics_iot_1796411513795.jpg',
  },
  {
    id: 'prog-coding-software',
    order: 4,
    title: 'Coding, Software Development & Emerging Technology',
    shortDescription:
      'Beginner programming, logical thinking, web platforms, software prototypes and responsible AI awareness.',
    overview:
      'Spanning TechReform Development and club learning tracks, this programme guides young people from foundational logical thinking and creative coding into building simple websites, software prototypes, and locally relevant digital platforms—paired with age-appropriate awareness of artificial intelligence and responsible use.',
    objectives: [
      'Introduce structured logical thinking and beginner programming workflows.',
      'Support learners in building simple websites, applications, and digital prototypes.',
      'Promote age-appropriate awareness of emerging technology, AI literacy, and ethics.',
    ],
    targetBeneficiaries:
      'Youth, secondary club members, and tertiary learners developing software fluency.',
    keyActivities: [
      'Beginner programming and computational thinking clinics',
      'Web development and locally relevant digital platform prototyping',
      'Age-appropriate emerging technology and responsible AI awareness sessions',
      'Collaborative team debugging and project documentation',
    ],
    expectedOutcomes: [
      'Participants practise coding, digital creation, and structured problem-solving',
      'Working software prototypes addressing school or community needs',
      'Informed, critical understanding of emerging digital tools',
    ],
    ctaLabel: 'Volunteer as a Technical Mentor',
    imageUrl: '/src/assets/images/community_hackathon_hub_1796411514790.jpg',
  },
  {
    id: 'prog-teacher-capacity',
    order: 5,
    title: 'Teacher & Institutional Digital Capacity Building',
    shortDescription:
      'Training teachers, school liaisons and institutions in digital readiness, workflow improvement and maintenance.',
    overview:
      'Reflecting TechReform Transformation and TechReform Infrastructure, this programme supports teachers, school administrators, and public or civil society institutions to adopt technology responsibly—strengthening lesson preparation, administrative workflows, basic IT networking awareness, and local maintenance capacity.',
    objectives: [
      'Help teachers use digital tools for lesson preparation, classroom activities, and administration.',
      'Help partner institutions understand their digital needs and responsible workflow adoption.',
      'Build local capacity for basic IT infrastructure care and maintenance.',
    ],
    targetBeneficiaries:
      'School teachers, club staff liaisons, headteachers, and institutional personnel.',
    keyActivities: [
      'Practical educator workshops on digital lesson preparation and classroom tools',
      'Institutional digital readiness assessments and workflow support',
      'Basic IT infrastructure, networking awareness, and preventative maintenance training',
      'Ongoing coordination with designated school staff liaisons',
    ],
    expectedOutcomes: [
      'Educators strengthen their ability to integrate technology into learning',
      'Partner institutions identify practical digital next steps and maintenance routines',
      'Sustainable local technical capacity inside schools and partner offices',
    ],
    ctaLabel: 'Explore Institutional Collaboration',
    imageUrl: '/src/assets/images/programme_teacher_capacity_1796411513752.jpg',
  },
  {
    id: 'prog-innovation-hackathons',
    order: 6,
    title: 'Inter-School Hackathons, Exhibitions & Innovation Awards',
    shortDescription:
      'Connecting school technology clubs through hackathons, technology exhibitions, peer exchange and TechReform Innovation Awards.',
    overview:
      'As the School Technology Clubs Network grows, TechReform intends to connect participating clubs through shared events where student teams design solutions within set periods, display prototypes to educators and partners, and earn recognition that values improvement and teamwork alongside technical sophistication.',
    objectives: [
      'Give student teams across different schools opportunities to collaborate and share ideas.',
      'Showcase prototypes, inventions, software, and research to peers, educators, and partners.',
      'Recognise effort, teamwork, and thoughtful problem-solving fairly across varied resource levels.',
    ],
    targetBeneficiaries:
      'Partner School Technology Clubs, student innovators, club mentors, and educators.',
    keyActivities: [
      'Inter-school hackathons addressing selected school or community challenges',
      'Public school technology exhibitions and peer learning exchanges',
      'TechReform Innovation Awards (including Best IoT, Best Robotics, Most Improved Club, and Outstanding Mentor)',
      'Documentation of student prototypes in Club Progress Portfolios',
    ],
    expectedOutcomes: [
      'Connected network of student innovators and mentors across South Sudan',
      'Fair recognition celebrating creativity, teamwork, and measurable improvement',
      'Stronger community visibility for youth-led technology solutions',
    ],
    ctaLabel: 'Sponsor an Exhibition or Award',
    imageUrl: '/src/assets/images/community_hackathon_hub_1796411514790.jpg',
  },
  {
    id: 'prog-community-empowerment',
    order: 7,
    title: 'Community Digital Empowerment & Outreach',
    shortDescription:
      'Youth engagement, community outreach, digital inclusion campaigns, mentoring and volunteer activities.',
    overview:
      'Guided by TechReform Community, this longer-term proposal extends introductory digital awareness, inclusion campaigns, and practical skills beyond school walls—prioritising attention to gender, accessibility, and participation barriers so technology serves underserved communities.',
    objectives: [
      'Address participation, gender, and accessibility barriers to introductory digital learning.',
      'Deliver practical digital awareness and basic skills activities with community partners.',
      'Mobilise local professionals and volunteers to mentor emerging community learners.',
    ],
    targetBeneficiaries:
      'Underserved youth, community groups, local leaders, and first-time digital learners.',
    keyActivities: [
      'Introductory digital awareness and safety workshops in partnership with community hosts',
      'Targeted inclusion outreach welcoming young women and underrepresented learners',
      'Volunteer-supported mentoring and peer guidance sessions',
      'Community-led identification of local digital access barriers',
    ],
    expectedOutcomes: [
      'More community members gain confidence using everyday digital tools safely',
      'Inclusive participation across gender and socioeconomic backgrounds',
      'Stronger local ownership of community digital inclusion efforts',
    ],
    ctaLabel: 'Collaborate on Community Outreach',
    imageUrl: '/src/assets/images/programme_digital_literacy_1796411513322.jpg',
  },
];

export const SEED_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-juba-establishment',
    slug: 'organisational-establishment-and-governance-preparation',
    title: 'Phase 1: Organisational Establishment, Governance & Safeguarding Preparation',
    category: 'ongoing',
    focusArea: 'Transformation',
    overview:
      'Current founding-stage work in Juba to complete legal registration preparations, formalise proposed governance and safeguarding policies, engage initial school stakeholders, and validate TechReform South Sudan’s first pilot workshop.',
    problemStatement:
      'Responsible youth and school technology programmes require formal safeguarding rules, clear partner roles, transparent financial controls, and documented local needs before delivering field activities.',
    objectives: [
      'Complete legal registration, governance structure, and core safeguarding policy preparation.',
      'Consult educators and school leaders in Juba to identify practical needs and barriers.',
      'Finalise permissions, mentor screening procedures, and budget plans for the first proposed pilot.',
    ],
    activities: [
      'Preparing founding governance, child safeguarding, data protection, and MEL frameworks',
      'Stakeholder consultations with prospective partner schools and community educators in Juba',
      'Curriculum and safe low-voltage equipment planning for introductory school workshops',
    ],
    targetBeneficiaries:
      'Prospective partner schools, educators, mentors, and founding partners in Juba.',
    location: 'Juba, South Sudan',
    timeline: 'Ongoing — Phase 1 (Establish)',
    imageUrl: '/src/assets/images/programme_teacher_capacity_1796411513752.jpg',
    outcomes: '',
    isVerifiedOutcome: false,
  },
  {
    id: 'proj-young-innovators-iot-pilot',
    slug: 'young-innovators-iot-workshop-pilot',
    title: 'First Proposed Pilot: Young Innovators IoT Workshop',
    category: 'upcoming',
    focusArea: 'Innovation',
    overview:
      'A proposed one-day beginner-friendly introductory workshop for secondary school students at one school in Juba, introducing the Internet of Things, basic electronics, sensors, microcontrollers, guided practical activities, and a student demonstration.',
    problemStatement:
      'Secondary students rarely encounter affordable, hands-on electronics or sensor systems in class. A focused one-day pilot allows safe, practical testing before launching continuing clubs.',
    objectives: [
      'Introduce beginner secondary students to low-voltage electronics, sensors, and microcontrollers.',
      'Deliver guided practical activities culminating in a student demonstration.',
      'Confirm written school approval, facilitators, safe equipment, final budget, and child-safeguarding arrangements before launch.',
    ],
    activities: [
      'Securing written school approval, confirmed date, venue, and safeguarding arrangements',
      'Assembling safe low-voltage microcontroller and sensor workshop kits',
      'Delivering one-day guided hands-on IoT learning and student demonstrations',
    ],
    targetBeneficiaries:
      'Beginner secondary school students at a partner school in Juba.',
    location: 'Juba, South Sudan (Target School Pending Confirmation)',
    timeline: 'Proposed Pilot — Pending Pre-Launch Approvals',
    imageUrl: '/src/assets/images/programme_robotics_iot_1796411513795.jpg',
    outcomes: '',
    isVerifiedOutcome: false,
  },
  {
    id: 'proj-school-clubs-network',
    slug: 'techreform-school-technology-clubs-network',
    title: 'TechReform School Technology Clubs Network',
    category: 'upcoming',
    focusArea: 'Education',
    overview:
      'TechReform South Sudan’s proposed flagship school-based programme designed to establish continuing Technology Clubs with dedicated mentors, nominated school liaisons, student leadership, and Club Progress Portfolios.',
    problemStatement:
      'Occasional one-off workshops do not build lasting skills. Schools need continuing peer spaces where students practise computing, coding, electronics, and problem-solving throughout the school term.',
    objectives: [
      'Partner formally with schools in Juba to host dedicated, continuing Technology Clubs.',
      'Appoint screened mentors alongside school-nominated staff liaisons.',
      'Maintain a structured Club Progress Portfolio for each club to track attendance and projects.',
    ],
    activities: [
      'School partnership agreements and staff liaison nomination',
      'Mentor screening, safeguarding briefing, and structured session planning',
      'Weekly hands-on sessions covering digital literacy, coding, IoT, robotics, and AI awareness',
    ],
    targetBeneficiaries:
      'Secondary school students, student club officers, and partner school liaisons in Juba.',
    location: 'Juba, South Sudan (Phase 2 — Pilot in Juba)',
    timeline: 'Proposed Flagship Programme — In Development',
    imageUrl: '/src/assets/images/hero_tech_innovators_1796411512814.jpg',
    outcomes: '',
    isVerifiedOutcome: false,
  },
  {
    id: 'proj-digital-literacy-schools',
    slug: 'digital-literacy-for-schools',
    title: 'Digital Literacy for Schools',
    category: 'upcoming',
    focusArea: 'Education',
    overview:
      'Concept for development introducing practical sessions on computer use, file management, digital safety, productivity tools, and responsible internet use for school learners.',
    problemStatement:
      'Many learners lack structured exposure to fundamental desktop operations, file organisation, and safe internet habits needed for modern study and work.',
    objectives: [
      'Develop beginner-friendly modular lessons on computer use and productivity tools.',
      'Embed practical digital safety and responsible internet citizenship in every module.',
      'Adapt exercises to each participating school’s available hardware.',
    ],
    activities: [
      'Curriculum adaptation for varied school computer lab capacities',
      'Guided practical keyboarding, office productivity, and digital safety exercises',
      'Pre- and post-session skill progress documentation',
    ],
    targetBeneficiaries:
      'Primary and secondary school students beginning practical computer learning.',
    location: 'Juba, South Sudan',
    timeline: 'Concept for Development',
    imageUrl: '/src/assets/images/programme_digital_literacy_1796411513322.jpg',
    outcomes: '',
    isVerifiedOutcome: false,
  },
  {
    id: 'proj-teacher-digital-skills',
    slug: 'teacher-digital-skills-capacity',
    title: 'Teacher Digital Skills',
    category: 'upcoming',
    focusArea: 'Transformation',
    overview:
      'Concept for development providing practical training and support to help teachers use digital tools for lesson preparation, classroom activities, and school administration.',
    problemStatement:
      'School technology initiatives fail to endure unless teachers have practical, low-jargon support to integrate digital tools into everyday teaching and administration.',
    objectives: [
      'Equip educators to prepare teaching materials and manage class records digitally.',
      'Strengthen school staff liaisons’ readiness to oversee student technology clubs safely.',
      'Promote basic equipment care and local maintenance habits.',
    ],
    activities: [
      'Hands-on educator clinics tailored to real classroom and administrative workflows',
      'Practical troubleshooting and preventative device stewardship guidance',
      'Peer learning exchanges among partner school teachers',
    ],
    targetBeneficiaries:
      'Secondary school teachers, club staff liaisons, and school administrators.',
    location: 'Juba, South Sudan',
    timeline: 'Concept for Development',
    imageUrl: '/src/assets/images/programme_teacher_capacity_1796411513752.jpg',
    outcomes: '',
    isVerifiedOutcome: false,
  },
  {
    id: 'proj-community-tech-outreach',
    slug: 'community-technology-outreach',
    title: 'Community Technology Outreach',
    category: 'upcoming',
    focusArea: 'Community',
    overview:
      'A longer-term proposal to deliver introductory digital awareness, safety, and foundational skills activities in partnership with community organisations beyond formal schools.',
    problemStatement:
      'Out-of-school youth and underserved community members face steep barriers to basic digital literacy and safe technology use.',
    objectives: [
      'Partner with community venues to host inclusive introductory technology sessions.',
      'Address gender and accessibility barriers to digital participation.',
      'Connect interested community learners with mentoring and volunteer support.',
    ],
    activities: [
      'Community needs consultations and partner host coordination',
      'Introductory digital awareness, safety, and basic productivity workshops',
      'Volunteer mentoring and local sustainability planning',
    ],
    targetBeneficiaries:
      'Out-of-school youth, women’s groups, and underserved community members.',
    location: 'Juba & Surrounding Communities, South Sudan',
    timeline: 'Longer-Term Proposal — Phase 3/4 Horizon',
    imageUrl: '/src/assets/images/community_hackathon_hub_1796411514790.jpg',
    outcomes: '',
    isVerifiedOutcome: false,
  },
];

export const SEED_ARTICLES: ArticleItem[] = [
  {
    id: 'art-founding-profile',
    slug: 'techreform-south-sudan-founding-organisational-profile',
    title: 'Introducing TechReform South Sudan: Our Founding Organisational Profile & Vision',
    category: 'Organisational Announcements',
    excerpt:
      'How TechReform South Sudan is being established in Juba with a transparent, phased approach to digital literacy, school technology clubs, and youth innovation.',
    content: `Technology is changing how people learn, work, communicate and solve problems. Yet access to these opportunities is not equal. Many young people and communities still face barriers to digital knowledge, practical experience, equipment and guidance.\n\nTechReform South Sudan is currently in its establishment phase in Juba, being developed to advance inclusive digital transformation through technology education, innovation, digital skills development, institutional capacity building and practical technology solutions.\n\nOur central belief is straightforward: South Sudanese people should be equipped not only to use technology, but also to understand it, build it, manage it and shape how it serves their communities.\n\nBecause meaningful change takes time, commitment and collaboration, we are being transparent about our current stage. TechReform is not yet legally registered, and our six programme areas represent proposed strategic directions rather than active field delivery. We intend to complete governance and safeguarding preparations in Phase 1, launch focused pilots in Juba in Phase 2, document progress honestly through Club Progress Portfolios, and grow through trusted partnerships.`,
    author: 'Mading Daniel, Founder and Executive Director',
    publishedDate: '2026-12-01',
    readTime: '4 min read',
    imageUrl: '/src/assets/images/hero_tech_innovators_1796411512814.jpg',
  },
  {
    id: 'art-school-clubs-network',
    slug: 'building-a-generation-of-young-innovators-school-clubs',
    title: 'Building a Generation of Young Innovators Through School Technology Clubs',
    category: 'Technology Education',
    excerpt:
      'Why continuing, mentor-guided School Technology Clubs—supported by school staff liaisons and safeguarding—sit at the centre of our proposed model.',
    content: `Rather than limiting engagement to occasional workshops, TechReform intends to build an ongoing presence in partner schools and encourage a lasting culture of technology learning.\n\nUnder our proposed TechReform School Technology Clubs Network, every school that formally partners with TechReform will host a dedicated Technology Club and identify a teacher or staff liaison. TechReform intends to arrange screened, dedicated mentors to guide structured sessions while students take active leadership roles as club officers and project leads.\n\nInside the clubs, learning will progress across six practical areas: digital literacy, coding and programming, electronics and IoT, robotics and automation, age-appropriate emerging technology and AI awareness, and community problem-solving projects. Every club will also maintain a Club Progress Portfolio to document sessions, skills gained, and student reflections honestly.`,
    author: 'TechReform Education Desk',
    publishedDate: '2026-11-24',
    readTime: '3 min read',
    imageUrl: '/src/assets/images/programme_digital_literacy_1796411513322.jpg',
  },
  {
    id: 'art-iot-pilot-concept',
    slug: 'designing-our-first-proposed-pilot-young-innovators-iot-workshop',
    title: 'Preparing Our First Proposed Pilot: Young Innovators IoT Workshop',
    category: 'Youth Innovation',
    excerpt:
      'What goes into preparing a safe, beginner-friendly one-day electronics, sensors, and microcontroller workshop for secondary students in Juba.',
    content: `Our first proposed pilot concept is the Young Innovators IoT Workshop—a beginner-friendly, one-day introductory learning experience for secondary school students at one school in Juba.\n\nUsing safe, low-voltage electronics, sensors, and microcontrollers, students will explore how physical components and simple logic connect to solve practical everyday problems, culminating in a live student demonstration.\n\nJust as important as the technical curriculum is responsible preparation. Before the workshop is announced as confirmed, TechReform will secure written school approval, a confirmed date and venue, screened facilitators, safe low-voltage equipment, a finalised budget, and appropriate child-safeguarding arrangements.`,
    author: 'TechReform Innovation Team',
    publishedDate: '2026-11-18',
    readTime: '4 min read',
    imageUrl: '/src/assets/images/programme_robotics_iot_1796411513795.jpg',
  },
  {
    id: 'art-safeguarding-accountability',
    slug: 'how-we-intend-to-be-accountable-safeguarding-and-governance',
    title: 'How We Intend to Be Accountable: Safeguarding, Governance and Honest Reporting',
    category: 'Digital Transformation',
    excerpt:
      'Why child safeguarding, data protection, transparent budgets, and honest distinction between plans and results come first.',
    content: `Digital transformation is not only about equipment or software—it depends on people, training, local ownership, responsible use, and institutional integrity.\n\nAs TechReform South Sudan develops its organisational establishment, we are prioritising seven foundational policy frameworks: child safeguarding and protection (including mentor conduct and supervision), finance and anti-fraud controls, HR and volunteer management, health and safety, data protection and photo consent, conflict of interest and feedback mechanisms, and monitoring, evaluation, and learning (MEL).\n\nNo claim is made that these policies have already been formally adopted; rather, putting them in place alongside legal registration is our first operational priority before scaling school activities.`,
    author: 'TechReform Governance Desk',
    publishedDate: '2026-11-10',
    readTime: '3 min read',
    imageUrl: '/src/assets/images/programme_teacher_capacity_1796411513752.jpg',
  },
];
