export interface BlogSection {
  type: "paragraph" | "heading" | "list" | "quote";
  text?: string;
  items?: string[];
  author?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  imageSrc: string;
  featured?: boolean;
  metaDescription: string;
  content: BlogSection[];
  relatedPosts: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "nepal-workforce-advantage",
    title: "Why Nepali Workers Excel in Global Markets",
    excerpt:
      "Discover the unique qualities that make Nepali workers highly sought after worldwide - from their renowned discipline and loyalty to their exceptional work ethic and adaptability.",
    metaDescription:
      "Learn why Nepali workers are in high demand globally: discipline, loyalty, adaptability, and a proven track record across construction, hospitality, and healthcare.",
    date: "March 15, 2024",
    readTime: "6 min read",
    author: "HR Team",
    category: "Recruitment",
    imageSrc: "/lovable-uploads/8dced82a-6a2c-48ee-a060-463c28764183.png",
    featured: true,
    content: [
      { type: "paragraph", text: "For decades, Nepali workers have built a global reputation as reliable, hardworking, and adaptable professionals. From the Gulf to Europe, from construction sites to luxury hotels, they have become a workforce of choice for employers who value consistency and integrity." },
      { type: "heading", text: "A Culture of Discipline and Loyalty" },
      { type: "paragraph", text: "Discipline is woven into Nepali culture. Workers arrive on time, follow instructions carefully, and demonstrate long-term loyalty to their employers — qualities that significantly reduce turnover costs." },
      { type: "heading", text: "Adaptability Across Sectors" },
      { type: "list", items: ["Construction and infrastructure", "Hospitality and tourism", "Healthcare and elder care", "Manufacturing and logistics", "Agriculture and seasonal work"] },
      { type: "heading", text: "Pre-Deployment Training" },
      { type: "paragraph", text: "Before deployment, candidates complete language, cultural, and skills training so they can contribute productively from day one." },
      { type: "quote", text: "Our Nepali staff are the backbone of our operations — punctual, professional, and a pleasure to work with.", author: "Hospitality Group, Cyprus" },
    ],
    relatedPosts: ["3", "4", "5"],
  },
  {
    id: "2",
    title: "Navigating EU Work Visa Requirements",
    excerpt:
      "A comprehensive guide to understanding European Union work visa requirements and how our in-house legal team ensures smooth processing for your workforce.",
    metaDescription:
      "Complete guide to EU work visas: documentation, timelines, and how Best HR Solutions' in-house legal team streamlines processing.",
    date: "February 22, 2024",
    readTime: "7 min read",
    author: "Legal Department",
    category: "Legal",
    imageSrc: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80",
    content: [
      { type: "paragraph", text: "Securing EU work visas requires careful preparation and a deep understanding of each member state's regulations. Our in-house legal team handles the entire process end-to-end." },
      { type: "heading", text: "Common Documentation" },
      { type: "list", items: ["Valid passport (minimum 18 months validity)", "Signed employment contract", "Proof of qualifications and experience", "Medical clearance and police certificate", "Health insurance coverage"] },
      { type: "heading", text: "Typical Timeline" },
      { type: "paragraph", text: "Most EU work visa applications take 6–12 weeks. We track every milestone and keep both candidate and employer informed." },
      { type: "heading", text: "How We Help" },
      { type: "paragraph", text: "From document attestation to embassy appointments, our legal team removes the uncertainty so employers receive ready-to-deploy workers." },
    ],
    relatedPosts: ["nepal-workforce-advantage", "3", "5"],
  },
  {
    id: "3",
    title: "Construction Sector Workforce Solutions",
    excerpt:
      "How we've successfully deployed over 500 skilled and semi-skilled workers to major construction projects across Europe and the Middle East.",
    metaDescription:
      "Case studies and best practices for deploying skilled construction workers internationally — from sourcing to on-site integration.",
    date: "March 10, 2024",
    readTime: "6 min read",
    author: "Recruitment Team",
    category: "Industry",
    imageSrc: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80",
    content: [
      { type: "paragraph", text: "The global construction industry faces persistent labor shortages. Our targeted sourcing model has placed over 500 skilled and semi-skilled workers across Europe and the Middle East." },
      { type: "heading", text: "Roles We Fill" },
      { type: "list", items: ["Masons, carpenters, steel fixers", "Heavy equipment operators", "Site supervisors and foremen", "Electricians and plumbers"] },
      { type: "heading", text: "Quality Assurance" },
      { type: "paragraph", text: "Every candidate is trade-tested before deployment. Site safety briefings and compliance training are part of pre-departure preparation." },
    ],
    relatedPosts: ["nepal-workforce-advantage", "2", "5"],
  },
  {
    id: "4",
    title: "Healthcare Staffing: Meeting International Standards",
    excerpt:
      "Our approach to recruiting qualified healthcare professionals who meet stringent international certification and competency requirements.",
    metaDescription:
      "How we recruit nurses, healthcare assistants, and dental staff who meet international licensing and competency standards.",
    date: "April 5, 2024",
    readTime: "8 min read",
    author: "Healthcare Division",
    category: "Healthcare",
    imageSrc: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80",
    content: [
      { type: "paragraph", text: "Healthcare placements demand the highest standards of credentialing, language fluency, and patient-care competence." },
      { type: "heading", text: "Verification Process" },
      { type: "list", items: ["License verification with issuing authority", "Clinical experience review", "English language assessment (OET/IELTS)", "Reference and background checks"] },
      { type: "heading", text: "Continuing Support" },
      { type: "paragraph", text: "We support candidates through registration with destination-country boards (e.g. NMBI in Ireland) and provide settling-in assistance after arrival." },
    ],
    relatedPosts: ["nepal-workforce-advantage", "5", "6"],
  },
  {
    id: "5",
    title: "The Role of Pre-Deployment Training",
    excerpt:
      "How comprehensive training programs ensure your workforce is ready to contribute from day one, reducing onboarding time and costs.",
    metaDescription:
      "Pre-deployment training reduces onboarding time and costs. Discover the modules that prepare workers for international assignments.",
    date: "May 18, 2024",
    readTime: "4 min read",
    author: "Training Department",
    category: "Training",
    imageSrc: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80",
    content: [
      { type: "paragraph", text: "Pre-deployment training transforms a new hire into a productive employee on day one." },
      { type: "heading", text: "Core Modules" },
      { type: "list", items: ["Destination-country language basics", "Workplace culture and etiquette", "Health, safety, and compliance", "Financial literacy and remittance planning"] },
      { type: "paragraph", text: "Workers report higher confidence and lower stress when arriving with this preparation." },
    ],
    relatedPosts: ["nepal-workforce-advantage", "3", "4"],
  },
  {
    id: "6",
    title: "Success Story: IT Team Augmentation in Southeast Asia",
    excerpt:
      "A case study on how we successfully recruited and deployed 50+ skilled IT professionals for a rapidly growing tech company.",
    metaDescription:
      "Case study: how Best HR Solutions augmented a Southeast Asian tech company's IT team with 50+ skilled engineers in under six months.",
    date: "June 30, 2024",
    readTime: "9 min read",
    author: "Case Studies",
    category: "Success",
    imageSrc: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80",
    content: [
      { type: "paragraph", text: "A fast-growing Southeast Asian tech company needed to scale its engineering team quickly without compromising quality." },
      { type: "heading", text: "Our Approach" },
      { type: "list", items: ["Defined role profiles with the client's tech leads", "Sourced from a curated talent pool of pre-vetted engineers", "Conducted technical assessments and culture-fit interviews", "Managed relocation and onboarding logistics"] },
      { type: "heading", text: "Results" },
      { type: "paragraph", text: "50+ engineers deployed in under six months. 95% retention after one year." },
      { type: "quote", text: "Best HR Solutions delivered the talent we needed at the speed our growth required.", author: "CTO, client company" },
    ],
    relatedPosts: ["2", "4", "5"],
  },
];

export const getBlogPostById = (id: string) => blogPosts.find((p) => p.id === id);
