const trackSubjects = {
  BSCpE: ["Computer Engineering Fundamentals", "Digital Logic Design", "Programming Fundamentals", "Microprocessors", "Computer Architecture", "Data Communications", "Embedded Systems", "Computer Networks", "Software Engineering", "Engineering Design", "Computer Engineering Practicum", "Capstone Project"],
  DSAI: ["Data Collection Fundamentals", "Data Annotation", "Data Quality Assurance", "Machine Learning Basics", "Artificial Intelligence Concepts", "Data Annotation Practicum", "AI Project Preparation", "Industry Competency"],
  AIPA: ["AI Prompting Fundamentals", "Prompt Engineering", "Workflow Automation", "AI Tools and Applications", "Automation Design", "Data Handling", "AI Prompting Practicum", "Industry Competency"],
  BSRT: ["Human Anatomy and Physiology", "Radiographic Positioning", "Radiologic Physics", "Radiation Protection", "Image Production", "Radiographic Procedures", "Computed and Digital Imaging", "Radiologic Pathology", "Clinical Internship", "Radiologic Technology Review"],
  BSPharm: ["Pharmaceutical Chemistry", "Pharmacognosy", "Drug Delivery Systems", "Pharmacology", "Dispensing Pharmacy", "Hospital Pharmacy", "Community Pharmacy", "Pharmaceutical Calculations", "Clinical Pharmacy", "Pharmacy Internship"],
  BSBio: ["General Biology", "Cell and Molecular Biology", "Genetics", "Microbiology", "Biochemistry", "Ecology", "Animal and Plant Biology", "Evolution", "Biological Research", "Biology Practicum"],
  BSMLS: ["Clinical Chemistry", "Hematology", "Microbiology and Parasitology", "Clinical Microscopy", "Immunology and Serology", "Blood Banking", "Histopathology", "Medical Laboratory Management", "Clinical Internship", "Medical Technology Review"],
  HealthTech: ["Health Services Fundamentals", "Human Anatomy", "Basic Clinical Procedures", "Health Records", "Patient Care", "Health Laboratory Basics", "Community Health", "Clinical Practicum"],
  PharmTech: ["Pharmacy Fundamentals", "Drug Information", "Dispensing Procedures", "Pharmaceutical Calculations", "Inventory and Storage", "Patient Assistance", "Community Pharmacy Practicum", "Industry Competency"],
  MedLabTech: ["Medical Laboratory Fundamentals", "Clinical Microscopy", "Hematology", "Microbiology", "Specimen Collection", "Laboratory Safety", "Clinical Practicum", "Industry Competency"],
  RadLabTech: ["Radiologic Laboratory Fundamentals", "Radiographic Equipment", "Radiation Safety", "Radiographic Procedures", "Image Processing", "Patient Care", "Clinical Practicum", "Industry Competency"],
  MidwiferyTech: ["Maternal and Child Health", "Prenatal Care", "Intrapartum Care", "Postnatal Care", "Newborn Care", "Family Planning", "Community Midwifery", "Clinical Practicum"],
  BSFS: ["Introduction to Forensic Science", "Crime Scene Investigation", "Forensic Biology", "Forensic Chemistry", "Evidence Collection", "Forensic Toxicology", "Criminalistics", "Forensic Laboratory Practice", "Legal Medicine", "Forensic Report Writing", "Forensic Practicum", "Research in Forensic Science"],
  BPED: ["Foundations of Physical Education", "Anatomy and Physiology", "Human Movement", "Fitness and Wellness", "Sports and Recreation", "Coaching Principles", "Adapted Physical Education", "Dance and Rhythm", "Physical Education Practicum", "Sports Management", "Action Research", "Licensure Exam Preparation"],
  BCAED: ["Introduction to Culture and Arts", "Creative Expression", "Arts Education Foundations", "Philippine Arts and Culture", "Visual Arts", "Performing Arts", "Arts Integration", "Community-Based Arts", "Arts Curriculum", "Cultural Heritage", "Teaching Practicum", "Arts Research"],
  BAComm: ["Communication Theory", "Media Writing", "Broadcasting", "Print and Digital Media", "Public Relations", "Communication Research", "Media Ethics", "Event Communication", "Multimedia Production", "Communication Campaigns", "Media Practicum", "Communication Seminar"],
  BAELS: ["Introduction to Linguistics", "English Grammar", "Academic Writing", "World Literature", "Discourse Analysis", "English Language Teaching", "Applied Linguistics", "Translation Studies", "Research Writing", "Media and Communication", "Language Practicum", "Capstone Project"],
  MPA: ["Public Administration Theory", "Public Policy", "Local Governance", "Public Finance", "Human Resource Management", "Development Administration", "Research Methods", "Capstone or Thesis"],
  HST: ["Hospitality Industry Orientation", "Food and Beverage Services", "Housekeeping Operations", "Front Office Service", "Hospitality Practicum", "Customer Service", "Event Operations", "Industry Competency"],
  BMST: ["Marketing Fundamentals", "Business Communication", "Sales Techniques", "Customer Service", "Digital Marketing", "Retail Operations", "Business Practicum", "Industry Competency"],
  CAST: ["Computer Systems Fundamentals", "Hardware Servicing", "Operating Systems", "Networking Basics", "Computer Applications", "Systems Maintenance", "ICT Practicum", "Industry Competency"],
  CMST: ["Communication Fundamentals", "Media Production", "Graphic Communication", "Digital Content", "Event Coverage", "Public Communication", "Communication Practicum", "Industry Competency"],
  BSEntrep: ["Entrepreneurial Mindset", "Opportunity Seeking", "Business Model Development", "Small Business Management", "Marketing Strategy", "Financial Planning", "Operations Management", "Innovation and Creativity", "Business Plan Development", "E-Commerce", "Enterprise Practicum", "Entrepreneurship Capstone"],
  NCII: ["Tourism Industry Orientation", "Tourism Promotion Basics", "Destination Knowledge", "Customer Service", "Tour Packaging", "Marketing Communication", "Tourism Promotion Practicum", "Industry Competency Assessment"],
  BSMT: ["Introduction to Marine Transportation", "Maritime English", "Shipboard Familiarization", "Navigation I", "Cargo Handling and Stowage", "Meteorology and Oceanography", "Marine Safety and Survival", "Navigation II", "Ship Operations", "Maritime Law", "Bridge Team Management", "Marine Transportation Internship"],
  BSMarE: ["Marine Engineering Fundamentals", "Basic Electricity", "Engineering Mathematics", "Internal Combustion Engines", "Marine Power Plants", "Marine Auxiliary Machinery", "Fluid Mechanics", "Shipboard Electrical Systems", "Marine Engineering Safety", "Automation and Controls", "Engine Room Resource Management", "Marine Engineering Internship"],
  BSCA: ["Introduction to Customs Administration", "Tariff Systems", "Customs Laws and Regulations", "International Trade", "Importation and Exportation Procedures", "Customs Brokerage", "Warehousing and Logistics", "Border Management", "Valuation and Classification", "Customs Auditing", "Supply Chain Management", "Customs Practicum"],
  BSIT: ["Fundamentals of Computing", "Computer Programming 1", "Discrete Mathematics", "Computer Programming 2", "Data Structures and Algorithms", "Database Systems", "Web Systems and Technologies", "Systems Analysis and Design", "Information Assurance and Security", "Human-Computer Interaction", "Systems Integration and Architecture", "Mobile Application Development", "IT Capstone Project 1", "Internship", "IT Capstone Project 2", "Current Trends in IT"],
  BSCS: ["Introduction to Computing", "Object-Oriented Programming", "Discrete Structures", "Data Structures", "Computer Organization", "Algorithms and Complexity", "Operating Systems", "Software Engineering", "Artificial Intelligence", "Computer Networks", "Theory of Computation", "Information Assurance", "CS Thesis 1", "Practical Internship", "CS Thesis 2", "Advanced Computing Seminar"],
  ACT: ["Computer Fundamentals", "Basic Office Applications", "Programming Fundamentals", "Networking Essentials", "Database Applications", "Web Design", "Systems Support", "Multimedia Applications", "Information Systems", "Workplace Internship", "Systems Administration", "ACT Industry Practicum"],
  BSBA: ["Business Principles", "Fundamentals of Marketing", "Business Communication", "Basic Accounting", "Human Resource Management", "Financial Management", "Operations Management", "Business Law", "Strategic Management", "Entrepreneurial Management", "Feasibility Study", "Internship"],
  BSA: ["Conceptual Framework and Accounting Standards", "Financial Accounting and Reporting", "Cost Accounting", "Intermediate Accounting", "Taxation", "Auditing", "Accounting Information Systems", "Management Advisory Services", "Corporate Governance", "Strategic Cost Management", "Accountancy Research", "Accounting Internship"],
  BSAIS: ["Accounting Fundamentals", "Information Technology Concepts", "Financial Accounting", "Spreadsheet Accounting", "Database for Accounting", "Accounting Information Systems", "Cost and Management Systems", "Internal Control and Audit", "Data Analytics", "Enterprise Systems", "AIS Capstone", "Professional Internship"],
  BSN: ["Anatomy and Physiology", "Microbiology and Parasitology", "Health Assessment", "Fundamentals of Nursing Practice", "Community Health Nursing", "Maternal and Child Nursing", "Medical-Surgical Nursing", "Nutrition and Diet Therapy", "Mental Health Nursing", "Care of the Older Adult", "Nursing Leadership and Management", "Nursing Internship"],
  BSCrim: ["Introduction to Criminology", "Human Rights Education", "Philippine Criminal Justice System", "Police Organization and Administration", "Criminal Investigation", "Criminalistics", "Correctional Administration", "Criminological Research", "Forensic Investigation", "Crime Detection and Investigation", "Crime Mapping", "On-the-Job Training"],
  BSHM: ["Introduction to Hospitality Industry", "Food and Beverage Service", "Housekeeping Operations", "Front Office Operations", "Food Safety and Sanitation", "Culinary Fundamentals", "Hospitality Supervision", "Hotel and Restaurant Management", "Event Management", "Revenue Management", "Hospitality Practicum", "Industry Immersion"],
  BSTM: ["Introduction to Tourism", "Philippine Culture and Heritage", "Tourism Law and Regulations", "Tour Guiding", "Transportation Management", "Tour and Travel Operations", "Tourism Marketing", "Hospitality and Tourism Ethics", "International Tourism", "Sustainable Tourism", "Tourism Practicum", "Industry Immersion"],
  BSREM: ["Principles of Real Estate", "Real Estate Economics", "Property Management", "Land Registration", "Real Estate Appraisal", "Real Estate Brokerage", "Housing Development", "Real Estate Finance", "Urban Planning", "Real Estate Ethics", "Real Estate Practicum", "Capstone Project"],
  BEEd: ["Child and Adolescent Development", "Foundations of Education", "The Teaching Profession", "Principles of Teaching", "Assessment in Learning", "Technology for Teaching", "Elementary Subject Content", "Classroom Management", "Inclusive Education", "Action Research", "Teaching Internship", "Licensure Exam Preparation"],
  BSEd: ["The Child and Adolescent Learner", "The Teaching Profession", "Facilitating Learning", "Curriculum Development", "Assessment of Learning", "Technology for Teaching", "Subject Specialization", "Research in Education", "Inclusive Education", "Instructional Leadership", "Teaching Internship", "Licensure Exam Preparation"],
  BAEL: ["Introduction to Linguistics", "English Grammar and Structure", "Academic Writing", "English Literature", "World Literature", "Advanced Composition", "Discourse Analysis", "English Language Teaching", "Translation Studies", "Media and Communication", "Language Research", "On-the-Job Training"],
  BAPS: ["Introduction to Political Science", "Philippine Politics and Governance", "Comparative Politics", "Political Theory", "Public Administration", "International Relations", "Local Governance", "Human Rights", "Political Research", "Public Policy", "Political Science Thesis", "Government Internship"],
  MAEd: ["Advanced Educational Foundations", "Research Methods in Education", "Curriculum Theory", "Educational Leadership", "Statistics for Research", "Educational Measurement", "Policy and Planning", "Thesis or Applied Project"],
  MBA: ["Advanced Management", "Managerial Economics", "Quantitative Methods", "Financial Management", "Strategic Marketing", "Human Resource Development", "Business Strategy", "MBA Applied Project"],
  JD: ["Persons and Family Relations", "Obligations and Contracts", "Criminal Law", "Constitutional Law", "Civil Law", "Commercial Law", "Remedial Law", "Legal Ethics", "Taxation Law", "Labor Law", "Legal Research and Writing", "Clinical Legal Education"],
  TECP: ["Principles of Teaching", "Classroom Observation", "Educational Technology", "Assessment and Evaluation", "Curriculum Planning", "Teaching Practicum"],
  DICT: ["ICT Fundamentals", "Office Productivity Tools", "Computer Programming", "Computer Hardware Servicing", "Networking Fundamentals", "ICT Industry Practicum", "Database Applications", "Systems Support"],
  DHST: ["Introduction to Hospitality", "Housekeeping Operations", "Food and Beverage Service", "Front Office Operations", "Food Safety", "Hospitality Practicum", "Event Operations", "Supervisory Skills"],
  DTST: ["Introduction to Tourism", "Tourism Geography", "Tour Operations", "Tour Guiding", "Transportation and Ticketing", "Tourism Practicum", "Destination Management", "Industry Immersion"],
  DIST: ["Industrial Security Principles", "Security Operations", "Access Control", "Investigation and Reporting", "Emergency Response", "Security Practicum", "Risk Management", "Security Supervision"]
};

function buildCurriculum(abbreviation, yearCount) {
  const subjects = trackSubjects[abbreviation] || ["Program Foundations", "Professional Practice", "Applied Learning", "Industry Experience"];
  const generalSubjects = [
    ["Understanding the Self", "The Contemporary World", "Purposive Communication", "Mathematics in the Modern World"],
    ["Readings in Philippine History", "Science, Technology and Society", "Art Appreciation", "Physical Education 1"],
    ["The Life and Works of Rizal", "Professional Ethics", "Entrepreneurship", "Research Methods"],
    ["Ethics in the Professions", "Seminar and Current Issues", "Thesis or Capstone", "Practicum"]
  ];

  return Array.from({ length: yearCount }, (_, yearIndex) => ({
    yearLevel: yearIndex + 1,
    semesters: [
      {
        name: "First Semester",
        subjects: [
          ...generalSubjects[yearIndex % generalSubjects.length].slice(0, 2),
          subjects[yearIndex * 4] || "Advanced Professional Course",
          subjects[yearIndex * 4 + 1] || "Professional Elective"
        ]
      },
      {
        name: "Second Semester",
        subjects: [
          ...generalSubjects[yearIndex % generalSubjects.length].slice(2),
          subjects[yearIndex * 4 + 2] || "Applied Course",
          subjects[yearIndex * 4 + 3] || "Field Experience"
        ]
      }
    ]
  }));
}

const schools = [
  {
    id: 2,
    name: "Aklan Catholic College",
    location: "Kalibo",
    province: "Aklan",
    type: "Private",
    description: "Aklan Catholic College (ACC) is a private Catholic higher education institution located in Kalibo, Aklan. Established on July 9, 1945, it is one of the oldest educational institutions in the province.",
    about: "The college provides quality education through undergraduate and graduate programs in fields such as Information Technology, Business Administration, Accountancy, Nursing, Criminology, Hospitality Management, Tourism, and Teacher Education. With its commitment to academic excellence, Christian values, and community development, Aklan Catholic College aims to develop knowledgeable, skilled, and responsible individuals prepared for their chosen careers.",
    address: "Archbishop Gabriel M. Reyes Street, Kalibo, 5600 Aklan, Philippines",
    email: "info@acc.edu.ph",
    phone: "(036) 268-4152 / (036) 268-8576 / (036) 268-9347",
    website: "https://acc.edu.ph",
    additionalCampus: "Mabasa Campus, Andagao, Kalibo, Aklan",
    courses: [
      { id: "acc-1", name: "BS Information Technology", abbreviation: "BSIT", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSIT", 4) },
      { id: "acc-2", name: "BS Computer Science", abbreviation: "BSCS", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSCS", 4) },
      { id: "acc-3", name: "Associate in Computer Technology", abbreviation: "ACT", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("ACT", 3) },
      { id: "acc-4", name: "BS Business Administration", abbreviation: "BSBA", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSBA", 4) },
      { id: "acc-5", name: "BS Accountancy", abbreviation: "BSA", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSA", 4) },
      { id: "acc-6", name: "BS Accounting Information System", abbreviation: "BSAIS", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSAIS", 4) },
      { id: "acc-7", name: "BS Nursing", abbreviation: "BSN", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSN", 4) },
      { id: "acc-8", name: "BS Criminology", abbreviation: "BSCrim", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSCrim", 4) },
      { id: "acc-9", name: "BS Hospitality Management", abbreviation: "BSHM", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSHM", 4) },
      { id: "acc-10", name: "BS Tourism Management", abbreviation: "BSTM", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSTM", 4) },
      { id: "acc-11", name: "BS Real Estate Management", abbreviation: "BSREM", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSREM", 4) },
      { id: "acc-12", name: "Bachelor of Elementary Education", abbreviation: "BEEd", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BEEd", 4) },
      { id: "acc-13", name: "Bachelor of Secondary Education", abbreviation: "BSEd", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSEd", 4) },
      { id: "acc-14", name: "BA English Language", abbreviation: "BAEL", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BAEL", 4) },
      { id: "acc-15", name: "BA Political Science", abbreviation: "BAPS", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BAPS", 4) },
      { id: "acc-16", name: "Master of Arts in Education", abbreviation: "MAEd", degree: "Graduate", category: "Graduate and Professional Programs", curriculum: buildCurriculum("MAEd", 2) },
      { id: "acc-17", name: "Master in Business Administration", abbreviation: "MBA", degree: "Graduate", category: "Graduate and Professional Programs", curriculum: buildCurriculum("MBA", 2) },
      { id: "acc-18", name: "Juris Doctor", abbreviation: "JD", degree: "Professional", category: "Graduate and Professional Programs", curriculum: buildCurriculum("JD", 4) },
      { id: "acc-19", name: "Teacher Education Certificate Program", abbreviation: "TECP", degree: "Certificate", category: "Other Academic Programs", curriculum: buildCurriculum("TECP", 1) },
      { id: "acc-20", name: "Three-Year Diploma in Information and Communication Technology", abbreviation: "DICT", degree: "Diploma", category: "Other Academic Programs", curriculum: buildCurriculum("DICT", 3) },
      { id: "acc-21", name: "Three-Year Diploma in Hospitality Services Technology", abbreviation: "DHST", degree: "Diploma", category: "Other Academic Programs", curriculum: buildCurriculum("DHST", 3) },
      { id: "acc-22", name: "Three-Year Diploma in Tourism Services Technology", abbreviation: "DTST", degree: "Diploma", category: "Other Academic Programs", curriculum: buildCurriculum("DTST", 3) },
      { id: "acc-23", name: "Three-Year Diploma in Industrial Security Technology", abbreviation: "DIST", degree: "Diploma", category: "Other Academic Programs", curriculum: buildCurriculum("DIST", 3) }
    ],
    requirements: [
      {
        category: "Freshman Applicants",
        items: [
          "Completed Aklan Catholic College application form",
          "Original and photocopy of Senior High School Report Card (Form 138)",
          "Original and photocopy of Senior High School diploma",
          "Certificate of Good Moral Character",
          "Certificate of Live Birth from the Philippine Statistics Authority",
          "Recent 2 x 2 inch ID photographs",
          "Photocopy of any valid government-issued or school ID"
        ]
      },
      {
        category: "Transferee Applicants",
        items: [
          "Completed Aklan Catholic College application form",
          "Certificate of Transfer Credentials or Honorable Dismissal",
          "Certified true copy of grades or transcript of records",
          "Certificate of Good Moral Character",
          "Certificate of Live Birth",
          "Recent 2 x 2 inch ID photographs"
        ]
      },
      {
        category: "Graduate and Professional Applicants",
        items: [
          "Completed graduate or professional program application form",
          "Official transcript of records",
          "NSO/PSA Certificate of Live Birth",
          "Certificate of Good Moral Character",
          "Honorable Dismissal or Transfer Credentials",
          "Recent 2 x 2 inch ID photographs",
          "Additional program-specific documents required by the Graduate School or Law Office"
        ]
      },
      {
        category: "Foreign or International Applicants",
        items: [
          "Completed application form",
          "Authenticated academic records and diploma",
          "Valid passport and visa or immigration documents",
          "English or Filipino translation of foreign records, when applicable",
          "Certificate of Good Moral Character",
          "Additional documentary requirements prescribed for international students"
        ]
      }
    ],
    admissionSteps: [
      "Submit the admission application and required documents to the Aklan Catholic College Admission Office.",
      "Complete the admissions interview or entrance assessment, if required by the selected program.",
      "Wait for the admission or enrollment evaluation from the College.",
      "Receive the registration clearance and proceed to assessment of tuition and fees.",
      "Enroll in the approved subjects and pay the assessed fees through the official payment process.",
      "Complete the enrollment requirements and attend the official orientation for new students."
    ]
  },
  {
    id: 3,
    name: "Aklan Polytechnic College",
    location: "Kalibo",
    province: "Aklan",
    type: "Private",
    description: "Aklan Polytechnic College (APC) is a private educational institution located in Kalibo, Aklan. Established on June 7, 1987, the college initially offered vocational and technical programs before expanding into maritime education, business, nursing, and tourism.",
    about: "It is particularly known for its maritime programs and commitment to developing skilled and globally competitive professionals. The institution provides higher education as well as junior and senior high school programs. Guided by its core values of Discipline, Knowledge, and Service, Aklan Polytechnic College aims to provide quality education and prepare students for their future careers.",
    address: "Quezon Avenue, Poblacion, Kalibo, 5600 Aklan, Philippines",
    email: "aklanpolytechnic@gmail.com",
    phone: "(036) 262-3203 / (036) 262-5751 / (036) 262-4628 / (036) 268-8762",
    website: "https://www.aklanpolytechnic.edu.ph",
    additionalCampus: "Maritime Training Center, Tambak, New Washington, Aklan, Philippines",
    courses: [
      { id: "apc-1", name: "BS Marine Transportation", abbreviation: "BSMT", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSMT", 4) },
      { id: "apc-2", name: "BS Marine Engineering", abbreviation: "BSMarE", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSMarE", 4) },
      { id: "apc-3", name: "BS Customs Administration", abbreviation: "BSCA", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSCA", 4) },
      { id: "apc-4", name: "BS Nursing", abbreviation: "BSN", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSN", 4) },
      { id: "apc-5", name: "BS Tourism Management", abbreviation: "BSTM", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSTM", 4) }
    ],
    requirements: [
      {
        category: "Freshman Applicants",
        items: [
          "Completed Aklan Polytechnic College application form",
          "Original and photocopy of Senior High School Report Card (Form 138)",
          "Original and photocopy of Senior High School diploma",
          "Certificate of Good Moral Character",
          "PSA Certificate of Live Birth",
          "Recent 2 x 2 inch ID photographs",
          "Valid school or government-issued identification",
          "Program-specific medical requirements, particularly for maritime and nursing programs"
        ]
      },
      {
        category: "Transferee Applicants",
        items: [
          "Completed application form",
          "Certificate of Transfer Credentials or Honorable Dismissal",
          "Certified copy of grades or transcript of records",
          "Certificate of Good Moral Character",
          "PSA Certificate of Live Birth",
          "Recent 2 x 2 inch ID photographs",
          "Program-specific admission or medical clearance"
        ]
      },
      {
        category: "Foreign or International Applicants",
        items: [
          "Completed application form",
          "Authenticated academic credentials and diploma",
          "Valid passport and visa or immigration documents",
          "Certified English translation of foreign records, when applicable",
          "Certificate of Good Moral Character",
          "Additional requirements prescribed for international students"
        ]
      }
    ],
    admissionSteps: [
      "Visit the Aklan Polytechnic College admission office or official website and obtain the application form.",
      "Submit the application form and documentary requirements for verification.",
      "Complete any entrance examination, interview, or program-specific assessment required.",
      "Wait for the admission evaluation and official enrollment clearance.",
      "Proceed to the registrar or enrollment office for subject registration and assessment of fees.",
      "Pay the assessed fees through the College's authorized payment process.",
      "Complete enrollment and attend the student orientation."
    ]
  },
  {
    id: 4,
    name: "Altavas College",
    location: "Altavas",
    province: "Aklan",
    type: "Public",
    description: "Altavas College is a public local college located in Sitio Pupos, Barangay Poblacion, Altavas, Aklan. Established in 2003 through a municipal government initiative, the institution was created to provide accessible and affordable higher education for students in Altavas and nearby communities.",
    about: "It offers educational opportunities in fields such as Criminology and Teacher Education, aiming to develop knowledgeable, skilled, and responsible graduates who can contribute to their communities and society.",
    address: "Sitio Pupos, Barangay Poblacion, Altavas, Aklan, Philippines",
    email: "altavas_college@yahoo.com",
    phone: "(036) 269-1287 / (036) 269-1059",
    website: "",
    courses: [
      { id: "alt-1", name: "BS Criminology", abbreviation: "BSCrim", degree: "Undergraduate", category: "College Programs", curriculum: buildCurriculum("BSCrim", 4) },
      { id: "alt-2", name: "Teacher Education Programs", abbreviation: "Education", degree: "Undergraduate", category: "College Programs", curriculum: buildCurriculum("BEEd", 4) }
    ],
    requirements: [
      {
        category: "Freshman Applicants",
        items: [
          "Completed Altavas College application form",
          "Senior High School Report Card (Form 138)",
          "Senior High School diploma",
          "Certificate of Good Moral Character",
          "PSA Certificate of Live Birth",
          "Recent 2 x 2 inch ID photographs",
          "Valid school or government-issued identification"
        ]
      },
      {
        category: "Transferee Applicants",
        items: [
          "Completed application form",
          "Certificate of Transfer Credentials or Honorable Dismissal",
          "Certified copy of grades or transcript of records",
          "Certificate of Good Moral Character",
          "PSA Certificate of Live Birth",
          "Recent 2 x 2 inch ID photographs"
        ]
      },
      {
        category: "Second Courser or Foreign Applicants",
        items: [
          "Completed application form",
          "Official academic records",
          "Certificate of Good Moral Character",
          "Valid identification documents",
          "Additional documents required for foreign or nontraditional applicants"
        ]
      }
    ],
    admissionSteps: [
      "Inquire at the Altavas College registrar or admissions office for the current application schedule.",
      "Secure and complete the college application form.",
      "Submit the required academic and identification documents.",
      "Attend an interview or entrance assessment if required by the College.",
      "Wait for the admission and enrollment evaluation.",
      "Proceed to enrollment, subject registration, and payment of assessed fees."
    ]
  },
  {
    id: 5,
    name: "Balete Community College",
    location: "Balete",
    province: "Aklan",
    type: "Public",
    description: "Balete Community College (BCC) is a public local higher education institution located in the Municipality of Balete, Aklan.",
    about: "It serves students from Balete and nearby communities by providing access to local higher education opportunities. As a community-based college, it aims to make tertiary education more accessible and support the development of skilled, knowledgeable, and responsible individuals who can contribute to the growth of their community and the province of Aklan.",
    address: "Miguel F. Calizo Street, Balete, 5614 Aklan, Philippines",
    email: "BalComCol@yahoo.com",
    phone: "(036) 272-3860 / (036) 272-3811",
    website: "",
    courses: [
      { id: "bcc-1", name: "BS Business Administration", abbreviation: "BSBA", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSBA", 4) },
      { id: "bcc-2", name: "Bachelor of Elementary Education", abbreviation: "BEEd", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BEEd", 4) },
      { id: "bcc-3", name: "Bachelor of Secondary Education", abbreviation: "BSEd", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSEd", 4) },
      { id: "bcc-4", name: "BS Hospitality Management", abbreviation: "BSHM", degree: "Undergraduate", category: "Undergraduate Programs", curriculum: buildCurriculum("BSHM", 4) }
    ],
    requirements: [
      {
        category: "Freshman Applicants",
        items: [
          "Completed Balete Community College application form",
          "Senior High School Report Card (Form 138)",
          "Senior High School diploma",
          "Certificate of Good Moral Character",
          "PSA Certificate of Live Birth",
          "Recent 2 x 2 inch ID photographs",
          "Valid school or government-issued identification"
        ]
      },
      {
        category: "Transferee Applicants",
        items: [
          "Completed application form",
          "Certified copy of grades or transcript of records",
          "Certificate of Transfer Credentials or Honorable Dismissal",
          "Certificate of Good Moral Character",
          "PSA Certificate of Live Birth",
          "Recent 2 x 2 inch ID photographs"
        ]
      },
      {
        category: "Second Courser or Other Applicants",
        items: [
          "Completed application form",
          "Official academic records",
          "Certificate of Good Moral Character",
          "Valid identification documents",
          "Additional documents required by the College"
        ]
      }
    ],
    admissionSteps: [
      "Inquire at the Balete Community College admissions or registrar office for application schedules.",
      "Secure and complete the application form.",
      "Submit the required academic and identification documents.",
      "Attend an interview or entrance assessment if required.",
      "Wait for the admission evaluation and enrollment clearance.",
      "Proceed to subject registration and payment of assessed fees.",
      "Complete enrollment and attend orientation."
    ]
  },
  {
    id: 6,
    name: "Batan Integrated College of Technology",
    location: "Batan",
    province: "Aklan",
    type: "Public",
    description: "Batan Integrated College of Technology (BICT) is a public local higher education institution located in Barangay Poblacion, Batan, Aklan.",
    about: "Supported by the local government, the college provides accessible higher education opportunities for students in Batan and nearby communities. It aims to develop knowledgeable, skilled, and competent individuals through academic and practical learning experiences. As a community-based institution, BICT contributes to local educational development by helping students prepare for professional careers and future employment.",
    address: "Poblacion, Batan, 5615 Aklan, Philippines",
    email: "",
    phone: "(036) 271-2121 / (036) 271-2021",
    website: "",
    courses: [
      { id: "bict-1", name: "Education", abbreviation: "Education", degree: "Academic field", category: "Academic Fields", curriculum: buildCurriculum("BEEd", 4) },
      { id: "bict-2", name: "Office Management", abbreviation: "Office Management", degree: "Academic field", category: "Academic Fields", curriculum: buildCurriculum("BSBA", 4) },
      { id: "bict-3", name: "Technology and Livelihood Education", abbreviation: "TLE", degree: "Academic field", category: "Academic Fields", curriculum: buildCurriculum("DICT", 3) }
    ],
    requirements: [
      {
        category: "Freshman Applicants",
        items: [
          "Completed application form",
          "Senior High School Report Card (Form 138)",
          "Senior High School diploma",
          "Certificate of Good Moral Character",
          "PSA Certificate of Live Birth",
          "Recent 2 x 2 inch ID photographs"
        ]
      },
      {
        category: "Transferee Applicants",
        items: [
          "Completed application form",
          "Transcript of records or certified copy of grades",
          "Certificate of Transfer Credentials or Honorable Dismissal",
          "Certificate of Good Moral Character",
          "PSA Certificate of Live Birth"
        ]
      }
    ],
    admissionSteps: [
      "Inquire at the BICT admissions or registrar office for the application schedule.",
      "Secure and complete the application form.",
      "Submit the required academic and identification documents.",
      "Attend an interview or assessment if required.",
      "Proceed to enrollment and registration after receiving clearance.",
      "Pay the assessed fees and attend orientation."
    ]
  },
  {
    id: 7,
    name: "Garcia College of Technology",
    location: "Kalibo",
    province: "Aklan",
    type: "Private",
    description: "Garcia College of Technology (GCT) is a private educational institution located in Kalibo, Aklan. Established in 1968 by Don Florencio M. Garcia and Doña Enrica Reyes Garcia, the college was founded to provide accessible education and respond to the growing technological and educational needs of students in Aklan and neighboring provinces.",
    about: "It offers academic programs in engineering, information technology, business, accountancy, and other professional fields. The institution is committed to providing affordable and accessible quality education while developing students' knowledge, skills, and capabilities to prepare them for their chosen careers and contribute to society.",
    address: "Osmeña Avenue, Estancia, Kalibo, 5600 Aklan, Philippines",
    email: "gct.kalibo@gmail.com",
    phone: "(036) 262-0624 / (036) 262-3280 / (036) 268-5131",
    website: "https://www.gct.edu.ph",
    registrarEmail: "gctregistrar.collegedept2021@gmail.com",
    registrarPhone: "(036) 262-8621",
    courses: [
      { id: "gct-1", name: "BS Civil Engineering", abbreviation: "BSCE", degree: "Undergraduate", category: "College / Undergraduate Programs", description: "Civil Engineering", curriculum: buildCurriculum("BSCE", 4) },
      { id: "gct-2", name: "BS Electrical Engineering", abbreviation: "BSEE", degree: "Undergraduate", category: "College / Undergraduate Programs", description: "Electrical Engineering", curriculum: buildCurriculum("BSEE", 4) },
      { id: "gct-3", name: "BS Mechanical Engineering", abbreviation: "BSME", degree: "Undergraduate", category: "College / Undergraduate Programs", description: "Mechanical Engineering", curriculum: buildCurriculum("BSME", 4) },
      { id: "gct-4", name: "BS Information Technology", abbreviation: "BSIT", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSIT", 4) },
      { id: "gct-5", name: "BS Computer Science", abbreviation: "BSCS", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSCS", 4) },
      { id: "gct-6", name: "BS Accountancy", abbreviation: "BSA", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSA", 4) },
      { id: "gct-7", name: "BS Business Administration", abbreviation: "BSBA", degree: "Undergraduate", category: "College / Undergraduate Programs", description: "Majors: Financial Management; Human Resource Development Management; Marketing Management; Operations Management", curriculum: buildCurriculum("BSBA", 4) },
      { id: "gct-8", name: "BS Office Administration", abbreviation: "BSOA", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSBA", 4) },
      { id: "gct-9", name: "BS Hotel and Restaurant Management", abbreviation: "BSHRM", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSHM", 4) },
      { id: "gct-10", name: "Associate in Computer Technology", abbreviation: "ACT", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("ACT", 3) }
    ],
    requirements: [
      {
        category: "Incoming Freshmen",
        items: [
          "High School Report Card (SF 9)",
          "Certificate of Good Moral Character from the previous school",
          "Four (4) copies of recent 1 x 1 ID pictures",
          "Photocopy of PSA Birth Certificate"
        ]
      },
      {
        category: "Transferees",
        items: [
          "Transfer Credentials / Honorable Dismissal",
          "Certified Copy of College Subjects Taken",
          "Certificate of Good Moral Character",
          "Four (4) copies of recent 1 x 1 ID pictures",
          "Photocopy of PSA Birth Certificate",
          "Apply for subject accreditation through the Registrar's Office, subject to approval by the College Dean"
        ]
      },
      {
        category: "Returning Students",
        items: [
          "Clearance from the previous semester",
          "School ID",
          "Grades from the previous semester"
        ]
      }
    ],
    admissionSteps: [
      "Prepare the admission requirements for your applicant classification: freshman, transferee, or returning student.",
      "Visit the Registrar's Office and submit your admission documents.",
      "Have your submitted credentials checked and verified by the appropriate school office.",
      "Coordinate with the appropriate department regarding your chosen degree program and enrollment.",
      "Complete enrollment by coordinating with the Registrar and Treasurer for the remaining procedures and payment assessment."
    ]
  },
  {
    id: 8,
    name: "Malay College",
    location: "Malay",
    province: "Aklan",
    type: "Public",
    description: "Malay College is a public local higher education institution located in Barangay Balusbos, Municipality of Malay, Aklan. Established in 2019 through Municipal Ordinance No. 396, the institution was created to provide accessible and affordable tertiary education to residents of Malay and nearby communities.",
    about: "It offers academic and technical-vocational learning opportunities designed to develop students' knowledge, practical skills, and professional competencies. With its focus on accessible education, tourism, hospitality, and technical training, Malay College aims to prepare graduates for employment and contribute to the economic and social development of the municipality.",
    address: "Barangay Balusbos, Malay, 5608 Aklan, Philippines",
    email: "malaycollege.ph@gmail.com",
    phone: "(036) 288-8905 / (036) 288-8903",
    website: "http://www.malaycollge.edu.ph/",
    applicationUrl: "https://mcc.edu.ph/admission-applicant/form",
    courses: [
      { id: "mcc-1", name: "BS Tourism Management", abbreviation: "BSTM", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSTM", 4) },
      { id: "mcc-2", name: "BS Hospitality Management", abbreviation: "BSHM", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSHM", 4) },
      { id: "mcc-3", name: "BS Entrepreneurship", abbreviation: "BSEntrep", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSEntrep", 4) },
      { id: "mcc-4", name: "Tourism Promotion Services", abbreviation: "NC II", degree: "Technical-Vocational", category: "Technical-Vocational Programs", curriculum: buildCurriculum("NCII", 1) }
    ],
    requirements: [
      {
        category: "Incoming Freshmen",
        items: [
          "Accomplished Online Application Form",
          "Two (2) 2 x 2 ID pictures",
          "One (1) 1 x 1 ID picture",
          "Long brown envelope",
          "Senior High School Report Card (Form 138)",
          "Junior High School / Senior High School Report Card",
          "PSA Birth Certificate",
          "Barangay Certificate of Residency",
          "Certificate of Good Moral Character"
        ]
      },
      {
        category: "Transferees",
        items: [
          "Accomplished Online Application Form",
          "Two (2) 2 x 2 ID pictures",
          "One (1) 1 x 1 ID picture",
          "Long brown envelope",
          "Transcript of Records or Copy of Grades",
          "Honorable Dismissal",
          "PSA Birth Certificate",
          "Barangay Certificate of Residency",
          "Certificate of Good Moral Character"
        ]
      }
    ],
    admissionSteps: [
      "Complete the online application form.",
      "Print and submit the application form with the required documents.",
      "Undergo application evaluation.",
      "Take the College Admission Test (CAT), if qualified.",
      "Receive the admission result.",
      "Complete the required assessments and interviews.",
      "Submit final credentials to the Registrar's Office.",
      "Proceed with enrollment."
    ]
  },
  {
    id: 9,
    name: "Northwestern Visayan Colleges",
    location: "Kalibo",
    province: "Aklan",
    type: "Private",
    description: "Northwestern Visayan Colleges (NVC) is a private, non-sectarian educational institution located in Estancia, Kalibo, Aklan. Established on April 7, 1948, the institution has a long history of providing educational opportunities to students in Aklan and neighboring provinces.",
    about: "It offers programs ranging from basic education to undergraduate and graduate studies, with academic fields including Education, Communication, Tourism, Hospitality Management, Business, Computer Science, Forensic Science, and Criminology. Through its commitment to academic excellence, research, and community service, NVC aims to develop knowledgeable, responsible, and globally competitive individuals prepared for their professional careers.",
    address: "National Highway, Estancia, Kalibo, 5600 Aklan, Philippines",
    email: "external_affairs@nvc.edu.ph",
    phone: "(036) 262-3439 / 0938-822-6705",
    website: "https://nvc.edu.ph/",
    guidancePhone: "0966-173-2823",
    libraryEmail: "library@nvc.edu.ph",
    courses: [
      { id: "nvc-1", name: "BS Criminology", abbreviation: "BSCrim", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSCrim", 4) },
      { id: "nvc-2", name: "BS Forensic Science", abbreviation: "BSFS", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSFS", 4) },
      { id: "nvc-3", name: "Bachelor of Elementary Education", abbreviation: "BEEd", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BEEd", 4) },
      { id: "nvc-4", name: "Bachelor of Secondary Education", abbreviation: "BSEd", degree: "Undergraduate", category: "College / Undergraduate Programs", description: "Majors: English, Mathematics, Filipino, and Social Studies", curriculum: buildCurriculum("BSEd", 4) },
      { id: "nvc-5", name: "Bachelor of Physical Education", abbreviation: "BPED", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BPED", 4) },
      { id: "nvc-6", name: "Bachelor of Culture and Arts Education", abbreviation: "BCAED", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BCAED", 4) },
      { id: "nvc-7", name: "BS Hospitality Management", abbreviation: "BSHM", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSHM", 4) },
      { id: "nvc-8", name: "BS Tourism Management", abbreviation: "BSTM", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSTM", 4) },
      { id: "nvc-9", name: "BS Business Administration", abbreviation: "BSBA", degree: "Undergraduate", category: "College / Undergraduate Programs", description: "Majors: Financial Management, Human Resource Management, and Marketing Management", curriculum: buildCurriculum("BSBA", 4) },
      { id: "nvc-10", name: "BS Computer Science", abbreviation: "BSCS", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSCS", 4) },
      { id: "nvc-11", name: "BA Communication", abbreviation: "BAComm", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BAComm", 4) },
      { id: "nvc-12", name: "BA English Language Studies", abbreviation: "BAELS", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BAELS", 4) },
      { id: "nvc-13", name: "Master of Arts in Education", abbreviation: "MAEd", degree: "Graduate", category: "Graduate Programs", description: "Specializations: Educational Management, Mathematics, and English", curriculum: buildCurriculum("MAEd", 2) },
      { id: "nvc-14", name: "Master in Public Administration", abbreviation: "MPA", degree: "Graduate", category: "Graduate Programs", description: "Concentrations: Local Government Management, Public Financial Management, Human Resource Management, and Rural Development", curriculum: buildCurriculum("MPA", 2) },
      { id: "nvc-15", name: "Hospitality Services Technology", abbreviation: "HST", degree: "Diploma", category: "Technical-Vocational Programs", curriculum: buildCurriculum("HST", 3) },
      { id: "nvc-16", name: "Business Marketing Services Technology", abbreviation: "BMST", degree: "Diploma", category: "Technical-Vocational Programs", curriculum: buildCurriculum("BMST", 3) },
      { id: "nvc-17", name: "Computer Application Servicing Technology", abbreviation: "CAST", degree: "Diploma", category: "Technical-Vocational Programs", curriculum: buildCurriculum("CAST", 3) },
      { id: "nvc-18", name: "Communication and Media Services Technology", abbreviation: "CMST", degree: "Diploma", category: "Technical-Vocational Programs", curriculum: buildCurriculum("CMST", 3) },
      { id: "nvc-19", name: "Food and Beverage Services NC II", abbreviation: "NC II", degree: "TESDA Qualification", category: "TESDA Short Courses / Qualifications", curriculum: buildCurriculum("NCII", 1) },
      { id: "nvc-20", name: "Housekeeping NC II", abbreviation: "NC II", degree: "TESDA Qualification", category: "TESDA Short Courses / Qualifications", curriculum: buildCurriculum("NCII", 1) },
      { id: "nvc-21", name: "Bookkeeping NC III", abbreviation: "NC III", degree: "TESDA Qualification", category: "TESDA Short Courses / Qualifications", curriculum: buildCurriculum("NCII", 1) },
      { id: "nvc-22", name: "Customer Service NC II", abbreviation: "NC II", degree: "TESDA Qualification", category: "TESDA Short Courses / Qualifications", curriculum: buildCurriculum("NCII", 1) },
      { id: "nvc-23", name: "Tourism Promotion Services NC II", abbreviation: "NC II", degree: "TESDA Qualification", category: "TESDA Short Courses / Qualifications", curriculum: buildCurriculum("NCII", 1) },
      { id: "nvc-24", name: "Driving NC II", abbreviation: "NC II", degree: "TESDA Qualification", category: "TESDA Short Courses / Qualifications", curriculum: buildCurriculum("NCII", 1) },
      { id: "nvc-25", name: "Real Estate Services NC II", abbreviation: "NC II", degree: "TESDA Qualification", category: "TESDA Short Courses / Qualifications", curriculum: buildCurriculum("NCII", 1) },
      { id: "nvc-26", name: "Computer Systems Servicing NC II", abbreviation: "NC II", degree: "TESDA Qualification", category: "TESDA Short Courses / Qualifications", curriculum: buildCurriculum("CAST", 1) },
      { id: "nvc-27", name: "Events Management Services NC III", abbreviation: "NC III", degree: "TESDA Qualification", category: "TESDA Short Courses / Qualifications", curriculum: buildCurriculum("HST", 1) },
      { id: "nvc-28", name: "Visual Graphic Design NC III", abbreviation: "NC III", degree: "TESDA Qualification", category: "TESDA Short Courses / Qualifications", curriculum: buildCurriculum("CMST", 1) }
    ],
    requirements: [
      {
        category: "Incoming College Freshmen",
        items: [
          "PSA Birth Certificate (original copy)",
          "Senior High School Report Card / Form 138 (1 original and 2 photocopies)",
          "Certificate of Good Moral Character (original copy)",
          "Form 137 / SF 10 Student's Permanent Record (original copy)",
          "Two (2) recent 2 x 2 ID pictures",
          "One (1) long white folder",
          "One (1) long brown envelope"
        ]
      },
      {
        category: "College Transferees",
        items: [
          "NSTP Serial Number",
          "Honorable Dismissal / Transfer Credentials",
          "True Copy of Grades from previous college or colleges",
          "Submit all regular college admission requirements"
        ]
      },
      {
        category: "Graduate School Applicants",
        items: [
          "PSA Birth Certificate (original copy)",
          "Marriage Certificate, if applicable to a married woman",
          "Undergraduate Transcript of Records",
          "Honorable Dismissal",
          "Two (2) recent 2 x 2 ID pictures",
          "One (1) long white folder",
          "One (1) long brown envelope"
        ]
      }
    ],
    admissionSteps: [
      "Choose your preferred academic program from NVC's available offerings.",
      "Prepare the required documents for your applicant classification.",
      "Visit the Admissions or Registrar's Office and submit your application documents.",
      "The school verifies your academic records and admission credentials.",
      "Complete enrollment requirements with the Registrar and relevant school offices.",
      "Finalize registration and obtain your enrollment documents and class schedule."
    ]
  },
  {
    id: 10,
    name: "Saint Gabriel College",
    location: "Kalibo",
    province: "Aklan",
    type: "Private",
    description: "Saint Gabriel College (SGC) is a private, non-sectarian educational institution located in Old Buswang, Kalibo, Aklan. Established in June 1971 as a nursing school, the institution has developed into a college offering education in health sciences and other academic fields.",
    about: "It provides programs designed to develop knowledgeable, skilled, and competent professionals, particularly in healthcare and allied medical services. Through its commitment to quality education and practical training, Saint Gabriel College aims to prepare students for professional careers and enable them to contribute to the healthcare needs of their communities.",
    address: "Old Buswang, Kalibo, 5600 Aklan, Philippines",
    email: "saintgabrielcollegestve2006@gmail.com",
    phone: "(036) 268-4454 / (036) 268-9055",
    website: "http://www.sgc.edu.ph/",
    courses: [
      { id: "sgc-1", name: "BS Nursing", abbreviation: "BSN", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSN", 4) },
      { id: "sgc-2", name: "BS Radiologic Technology", abbreviation: "BSRT", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSRT", 4) },
      { id: "sgc-3", name: "BS Pharmacy", abbreviation: "BSPharm", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSPharm", 4) },
      { id: "sgc-4", name: "BS Biology", abbreviation: "BSBio", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSBio", 4) },
      { id: "sgc-5", name: "BS Medical Technology / Medical Laboratory Science", abbreviation: "BSMLS", degree: "Undergraduate", category: "College / Undergraduate Programs", curriculum: buildCurriculum("BSMLS", 4) },
      { id: "sgc-6", name: "Health Services Technology", abbreviation: "HST", degree: "Three-Year Diploma", category: "Recognized Diploma Programs", curriculum: buildCurriculum("HealthTech", 3) },
      { id: "sgc-7", name: "Pharmacy Technology", abbreviation: "PharmTech", degree: "Three-Year Diploma", category: "Recognized Diploma Programs", curriculum: buildCurriculum("PharmTech", 3) },
      { id: "sgc-8", name: "Medical Laboratory Technology", abbreviation: "MedLabTech", degree: "Three-Year Diploma", category: "Recognized Diploma Programs", curriculum: buildCurriculum("MedLabTech", 3) },
      { id: "sgc-9", name: "Radiologic Laboratory Technology", abbreviation: "RadLabTech", degree: "Three-Year Diploma", category: "Recognized Diploma Programs", curriculum: buildCurriculum("RadLabTech", 3) },
      { id: "sgc-10", name: "Midwifery Technology", abbreviation: "MidwiferyTech", degree: "Three-Year Diploma", category: "Recognized Diploma Programs", curriculum: buildCurriculum("MidwiferyTech", 3) }
    ],
    requirements: [
      {
        category: "Incoming Freshmen - During Enrollment",
        items: [
          "Grade 12 Report Card (Form 138), back-to-back copy of the 2nd or 3rd quarter",
          "One (1) recent 2 x 2 ID picture with white background and collared shirt"
        ]
      },
      {
        category: "Incoming Freshmen - After Enrollment",
        items: [
          "Original Grade 12 Report Card (Form 138)",
          "Original Certificate of Good Moral Character",
          "Original PSA Birth Certificate",
          "Two (2) 2 x 2 ID pictures"
        ]
      },
      {
        category: "Transferees - During Enrollment",
        items: [
          "True Copy of Grades",
          "Honorable Dismissal / Transfer Credentials",
          "Certificate of Good Moral Character",
          "One (1) recent 2 x 2 ID picture"
        ]
      },
      {
        category: "Transferees - After Enrollment",
        items: [
          "Original True Copy of Grades",
          "Original Honorable Dismissal / Transfer Credentials",
          "Original Certificate of Good Moral Character",
          "Original PSA Birth Certificate",
          "Two (2) 2 x 2 ID pictures"
        ]
      }
    ],
    admissionSteps: [
      "Access the Saint Gabriel College online enrollment portal and complete the application.",
      "Select your preferred degree or diploma program.",
      "Upload digital copies of the required admission documents.",
      "Wait for the Admissions Office to verify the submitted documents.",
      "Complete enrollment and submit the required original documents."
    ]
  },
  {
    id: 12,
    name: "STI College – Kalibo",
    location: "Kalibo",
    province: "Aklan",
    type: "Private",
    description: "STI College – Kalibo is a private, non-sectarian higher education institution located in Capitol Site, Kalibo, Aklan. It is part of the STI Education Services Group, a nationwide network of schools offering college, senior high school, and technical-vocational programs.",
    about: "The campus offers programs in information technology, computer engineering, hospitality management, and tourism management.",
    address: "Capitol Site, Estancia, Kalibo, Aklan 5600, Philippines",
    email: "",
    phone: "(036) 268-3881",
    website: "https://www.sti.edu",
    facebook: "https://www.facebook.com/kalibo.sti.edu",
    applicationUrl: "https://apply.sti.edu/",
    courses: [
      { id: "sti-1", name: "BS Information Technology", abbreviation: "BSIT", degree: "Undergraduate", category: "College Degree Programs", description: "Software development, networking, and IT systems", curriculum: buildCurriculum("BSIT", 4) },
      { id: "sti-2", name: "BS Computer Engineering", abbreviation: "BSCpE", degree: "Undergraduate", category: "College Degree Programs", description: "Computer hardware, software, and embedded systems", curriculum: buildCurriculum("BSCpE", 4) },
      { id: "sti-3", name: "BS Hospitality Management", abbreviation: "BSHM", degree: "Undergraduate", category: "College Degree Programs", description: "Hotel, restaurant, and hospitality operations", curriculum: buildCurriculum("BSHM", 4) },
      { id: "sti-4", name: "BS Tourism Management", abbreviation: "BSTM", degree: "Undergraduate", category: "College Degree Programs", description: "Tourism, travel, and tourism operations", curriculum: buildCurriculum("BSTM", 4) },
      { id: "sti-5", name: "Data Collection and Annotation – Data Science-Artificial Intelligence", abbreviation: "DS-AI LII", degree: "TESDA Program", category: "TESDA Programs", description: "Level II", curriculum: buildCurriculum("DSAI", 1) },
      { id: "sti-6", name: "AI Prompting and Automation", abbreviation: "AI LIII", degree: "TESDA Program", category: "TESDA Programs", description: "Level III", curriculum: buildCurriculum("AIPA", 1) }
    ],
    requirements: [
      {
        category: "Freshmen",
        items: [
          "Original Grade 12 Report Card (SF9-SHS)",
          "Original Form 137 (SF10-SHS)",
          "PSA-issued Birth Certificate",
          "Certificate of Good Moral Character",
          "Medical Certificate with chest X-ray results"
        ]
      },
      {
        category: "Transferees",
        items: [
          "Certificate of Transfer (Honorable Dismissal)",
          "Official Transcript of Records",
          "PSA-issued Birth Certificate",
          "Certificate of Good Moral Character",
          "Medical Certificate with chest X-ray results"
        ]
      }
    ],
    admissionSteps: [
      "Apply online through the STI Online Application Portal.",
      "Select STI College – Kalibo.",
      "Complete the application form.",
      "Pay the required reservation fee.",
      "Submit proof of payment for validation.",
      "Prepare and submit the required admission documents to the Registrar's Office."
    ]
  }
];

export async function getSchools() {
  return schools;
}

export async function getSchoolById(id) {
  const schools = await getSchools();
  return schools.find((school) => String(school.id) === String(id)) || null;
}
