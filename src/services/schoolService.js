const trackSubjects = {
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
    type: "College",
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
    type: "College",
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
    type: "College",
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
    type: "College",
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
    type: "College",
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
    type: "College",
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
    type: "College",
    description: "A higher education institution located in Malay, Aklan. Program information will be added as it becomes available.",
    about: "This profile introduces Malay College in the AkaCampus directory. Contact the institution directly for current academic and admission information.",
    address: "Malay, Aklan",
    email: "",
    phone: "",
    website: "",
    courses: [],
    requirements: [],
    admissionSteps: []
  },
  {
    id: 9,
    name: "Northwestern Visayan Colleges",
    location: "Kalibo",
    province: "Aklan",
    type: "College",
    description: "A higher education institution located in Kalibo, Aklan. Program information will be added as it becomes available.",
    about: "This profile introduces Northwestern Visayan Colleges in the AkaCampus directory. Contact the institution directly for current academic and admission information.",
    address: "Kalibo, Aklan",
    email: "",
    phone: "",
    website: "",
    courses: [],
    requirements: [],
    admissionSteps: []
  },
  {
    id: 10,
    name: "Saint Gabriel College",
    location: "Kalibo",
    province: "Aklan",
    type: "College",
    description: "A higher education institution located in Kalibo, Aklan. Program information will be added as it becomes available.",
    about: "This profile introduces Saint Gabriel College in the AkaCampus directory. Contact the institution directly for current academic and admission information.",
    address: "Kalibo, Aklan",
    email: "",
    phone: "",
    website: "",
    courses: [],
    requirements: [],
    admissionSteps: []
  },
  {
    id: 11,
    name: "Santo Niño Seminary",
    location: "Numancia",
    province: "Aklan",
    type: "College",
    description: "A higher education institution located in Numancia, Aklan. Program information will be added as it becomes available.",
    about: "This profile introduces Santo Niño Seminary in the AkaCampus directory. Contact the institution directly for current academic and admission information.",
    address: "Numancia, Aklan",
    email: "",
    phone: "",
    website: "",
    courses: [],
    requirements: [],
    admissionSteps: []
  },
  {
    id: 12,
    name: "STI College – Kalibo",
    location: "Kalibo",
    province: "Aklan",
    type: "College",
    description: "A higher education institution located in Kalibo, Aklan. Program information will be added as it becomes available.",
    about: "This profile introduces STI College – Kalibo in the AkaCampus directory. Contact the institution directly for current academic and admission information.",
    address: "Kalibo, Aklan",
    email: "",
    phone: "",
    website: "",
    courses: [],
    requirements: [],
    admissionSteps: []
  }
];

export async function getSchools() {
  return schools;
}

export async function getSchoolById(id) {
  const schools = await getSchools();
  return schools.find((school) => String(school.id) === String(id)) || null;
}
