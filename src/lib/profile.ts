import { z } from "zod";

import { readJsonFile, writeJsonFile } from "@/lib/storage";
import type { Profile } from "@/lib/types";

const contactItemSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  value: z.string().min(1),
});

const resumeSectionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  content: z.string().min(1),
});

const skillSectionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  items: z.array(z.string().min(1)).min(1),
});

const profileSchema = z.object({
  name: z.string().min(2),
  band: z.string().min(1),
  totalExperienceYears: z.coerce.number().min(0),
  collinsExperienceYears: z.coerce.number().min(0),
  role: z.string().min(2),
  summary: z.string().min(10),
  contactItems: z.array(contactItemSchema).min(1),
  topSkills: z.array(z.string().min(1)).min(1),
  skillSections: z.array(skillSectionSchema).min(1),
  growthAreas: z.array(z.string().min(1)).min(1),
  resumeSections: z.array(resumeSectionSchema).min(1),
});

const defaultProfile: Profile = {
  name: "Sushil Kumar",
  band: "P3",
  totalExperienceYears: 10,
  collinsExperienceYears: 3,
  role: "Senior Lead Engineer (Avionics)",
  summary:
    "Senior full stack and automation engineering professional with 10 years of experience across aerospace, cloud platforms, DevOps, IoT/IIoT, analytics, and enterprise automation. Strong in software design and development, microservices, API-led solutions, Infrastructure as Code, AI agent building, cloud-native delivery, and high-reliability engineering practices including DO-178B/C and DO-330 aligned environments. Proven in leading development, mentoring teams, and delivering scalable solutions that reduce manual effort, improve quality, and support business-critical systems.",
  contactItems: [
    { id: "phone", label: "Phone", value: "8050315235" },
    { id: "email", label: "Email", value: "Sushil.kumar2099@gmail.com" },
    { id: "language", label: "Language", value: "English, Kannada, Hindi" },
    { id: "dob", label: "Date Of Birth", value: "28-02-1993" },
    { id: "nationality", label: "Nationality", value: "Indian" },
  ],
  topSkills: [
    "SW Design & Development",
    "DevOps",
    "Instructor-led training",
    "Full stack development",
    "Cloud computing",
    "Microservices",
    "IaC",
    "AI agent building",
    "AI skill design",
    "IoT/IIoT",
    "Web automation",
    "Robotics process automation",
    "DO-178B/C",
    "DO-330",
  ],
  skillSections: [
    {
      id: "programming",
      title: "Programming",
      items: ["C#", "Python", "JavaScript", "TypeScript", "HTML", "CSS", "Node.js", "SQL", "YAML", "VBA"],
    },
    {
      id: "backend-web",
      title: "Backend & Web",
      items: ["ASP.NET", ".NET Core", "REST API", "FastAPI", "Swagger", "Postman"],
    },
    {
      id: "devops-cloud",
      title: "DevOps, Cloud, DB & Containers",
      items: ["AWS", "GCP", "MongoDB", "SQL", "PostgreSQL", "Docker", "Kubernetes", "GitLab CI/CD", "Jenkins", "GitHub Actions", "JFrog"],
    },
    {
      id: "iot-tools",
      title: "IoT/IIoT, Analytics, Project & Requirement Management Tools",
      items: ["Connected IoT", "IIOT Edge Devices", "Grafana", "Power BI", "JIRA", "Jama"],
    },
    {
      id: "training-mentorship",
      title: "Training & Mentorship",
      items: ["Instructor-led SW CDO & Git training", "Mentorship", "ID review & filling"],
    },
  ],
  growthAreas: [
    "Resume builder content selection and section ordering",
    "Project impact stories linked to achievements",
    "Certificate vault and year-wise evidence tracking",
  ],
  resumeSections: [
    {
      id: "education",
      title: "EDUCATION",
      content:
        "Qualification: Master of Business Administration in General Management (M.B.A)\nBoard University: Annamalai University [June-2023]\n\nQualification: Bachelor of Engineering in Computer Science (B.E)\nSchool: Vijaya Vittala Institute of Technology, Bangalore [2016]\nBoard University: Visvesvaraya Technological University\n\nQualification: Diploma in Information Science and Technology (I.S)\nSchool: Raman Polytechnic, Bangalore [2013]\nBoard University: Department of Technical Education, Karnataka\n\nQualification: 10th (Metric Board)\nSchool: D A V High School, Gopalganj [2008]\nBoard University: Bihar Board.",
    },
    {
      id: "technical-skill",
      title: "TECHNICAL SKILL",
      content:
        "Programming and Scripting Languages - C#, Python, JavaScript, VBA, HTML, CSS, YAML, Terraform, RPA (UiPath, Power Automate), Auto IT, SQL.\n\nAPI Technologies - RESTful APIs, JSON, XML, SOAP, Microservices Architecture.\n\nTools - Swagger/Open API, Jenkins, AWS API Gateway, MySQL, GitHub, GitLab, Code Composer, JFrog, PyCharm, Visual Studio, Jama, Web Automation, Postman, CMMS.\n\nDevOps Tools and Cloud Computing - DevOps, DevSecOps, Docker, CI/CD, AWS and Google Cloud.\n\nFrameworks and Packages - ASP.NET, .NET Core, NumPy, Pandas, Selenium, Pillow, Py2pdf, Matplotlib, Requests, Beautiful Soup.\n\nProject Management Methodology and Tools - Agile, Scrum Methodology, JIRA.\n\nAnalytics Tools - Spotfire, Grafana, Power BI.\n\nInstrumentation - Douglas, Agilent, Backman Coulter, Tecan, Bio-Rad, Environment Control Chamber.",
    },
    {
      id: "current-work-experience",
      title: "CURRENT WORK EXPERIENCE",
      content:
        "Senior Lead Engineer (Avionics) | Collins Aerospace | Bangalore, Karnataka | From Nov-2023 - Present\n\nDesigned, developed, and tested a mission-critical aerospace AI-based Pilot Presence Detection GUI application for Collins, ensuring a high-quality user experience. Implemented a secure and resilient over-the-air (OTA) update system using API-driven components and multi-layer resource data update mechanisms.\n\nThis AI-based application was built using C#, Python, REST API, .NET frameworks such as WPF and WinForms. Designed and developed RESTful APIs and web applications for industry-based lab applications. Created a centralized API documentation repository using Open API/Swagger.\n\nDeveloped architectural blueprints, design patterns, and wireframes for aerospace applications as high-level and low-level designs. Designed secure build, test, and deploy pipelines using GitLab DevOps, security policies, code analysis, Coverity, and Docker across Linux and Windows platforms.\n\nMentored an intern and associate engineer on web applications, REST API, GitLab repository management, merge requests, code reviews, and CI/CD pipeline implementation. Participated in architecture reviews, Agile ceremonies, stakeholder roadmaps, and business alignment discussions. Ensured compliance with aerospace software expectations such as DO-178C.",
    },
    {
      id: "certification-courses-awards",
      title: "CERTIFICATION, COURSES, AWARDS & ACCOMPLISHMENTS",
      content:
        "Certification - ITIL Foundation | GRE750330242sk\n\nCourses - Google Project Management Certificate; Google IT Automation Professional Certificate; Professional Internet of Things (IoT) Certificate.\n\nAwards & Accomplishments -\nTop Performance Award - Recognized for introducing new technologies through IoT specialization and contribution toward automation of lab data quality checks for rice breeding.\n\nPassion in Action Award - Contributed during first product model development to maintain end-user instrument availability with no downtime while supporting software automation development projects.\n\nWalk the Extra Mile Award - Proposed and developed automation to download QR codes from internet sites and align them to PowerPoint design frames, resulting in major cost reduction.",
    },
    {
      id: "previous-work-experience",
      title: "PREVIOUS WORK EXPERIENCE",
      content:
        "IoT Cloud Developer (Specialist) | Bosch (India) Pvt Ltd | Bangalore, Karnataka | Oct-2022 - Nov-2023\nDeveloped backend software in C# for electronic vehicles, worked with AWS and Google Cloud, implemented cloud services, IaC scripts, and deployment automation, and collaborated with product managers on Jira epics, user stories, and estimation.\n\nSoftware Development Engineer (SDE-1) | Ayla Networks (India) Pvt Ltd | Bangalore, Karnataka | Apr-2022 - Oct-2022\nDesigned and developed Alexa and Google Home skills to enable voice control over hardware devices, maintained cloud-based user applications, monitored AWS and Google Cloud resources, and led Agile/Scrum meetings and solution strategy activities.\n\nJr. Equipment Maintenance & Automation Engineer | Bayer Crop Science | Bangalore, Karnataka | Aug-2020 - Mar-2022\nImplemented next-generation automation capability in R&D labs, led lab IT infrastructure and QMS systems, supported production environments, prepared technical documentation, automated workflows, trained lab teams, and developed software with Python, UiPath, Power Automate, and Visual Basic.\n\nSystem Engineer | Monsanto Research Center | Bangalore, Karnataka | Feb-2017 - Aug-2020\nMaintained and optimized applications developed in Python, VBA, and Auto IT, handled infrastructure planning and monitoring for robotics equipment, implemented software and OS rollouts, and wrote monitoring programs for servers, network devices, and dashboards.\n\nSystem Engineer (Trainee) | Frontier Business System Private Limited | Bangalore, Karnataka | Jul-2016 - Jan-2017\nProvided help desk and customer support, handled Spotfire, Citrix and mail client configuration, implemented network security, configured AirWatch, Symantec, RSA, Ping ID, and maintained Windows, Linux, virtual, storage, and backup server infrastructure.",
    },
    {
      id: "personal-details",
      title: "PERSONAL DETAILS",
      content:
        "Name - Sushil Kumar\nCurrent Address - 1st Floor MIG KHB Colony, K. Narayana Pura, Bangalore-560077\nPermanent Address - S/O Muneshwar Prasad, Village + Post - Bhitbherwan, Gopalganj, Bihar - 841428\nHobbies - Volunteering and participating in festivals, listening to music, surfing internet.\nInterest - Technology news and developments, automation to reduce human effort, innovation in Artificial Intelligence, Machine Learning, Chatbots, mobility devices, virtual reality, and space.\nPlace - Bengaluru\nSignature - Sushil Kumar",
    },
  ],
};

export async function getProfile() {
  const profile = await readJsonFile<Profile>("profile.json", defaultProfile);
  return profileSchema.parse(profile);
}

export async function saveProfile(input: Profile) {
  const profile = profileSchema.parse(input);
  await writeJsonFile("profile.json", profile);
  return profile;
}

export function profileCompletion(profile: Profile) {
  const checks = [
    profile.name,
    profile.band,
    profile.role,
    profile.summary,
    profile.topSkills.length > 0,
    profile.skillSections.length > 0,
    profile.growthAreas.length > 0,
  ];

  const completed = checks.filter(Boolean).length;
  return Math.round((completed / checks.length) * 100);
}
