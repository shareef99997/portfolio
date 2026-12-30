import taheiya from "../Assets/Logos/taheiya_logo.jpeg";
import quantum from "../Assets/Logos/quantum_security_systems_logo.jpeg";
import freelance from "../Assets/Logos/freelancer.png";
import datacamp from "../Assets/Logos/datacamp.jpeg";
import coursera from "../Assets/Logos/Coursera.png";
import misk from "../Assets/Logos/misk.jpeg"
import { useLanguage } from "../Context/LanguageContext";

// Import courses PDFs
import advancedSQL from "../Assets/Credentials/Courses/Associate Data Analyst in SQL/Statement of Accomplishment.pdf";
import powerbicoursera from "../Assets/Credentials/Courses/Microsoft Power BI Data Analyst/Certificate.pdf";
import miskvirtual from "../Assets/Credentials/Courses/Misk Data Analysis Cource/certificate.pdf";
import dataCampPython from "../Assets/Credentials/Courses/Data Analyst in Python/certificate.pdf";
import dataCampPowerBi from "../Assets/Credentials/Courses/Data Analyst in Power BI/Statement of Accomplishment.pdf";
import aouLogo from "../Assets/Logos/aou.jpeg"
// Import College Degree
import AOUCert from "../Assets/Credentials/Bachelor Degree/Certificate.pdf"
const resumeData = {
    en: {
        workExperience: [
            {
                title: "Front-end developer",
                company: "Taheiya",
                period: "Sep 2024 – Present",
                companyLogo: taheiya,
                description:
                    "I build the React interface for Taheiya’s Insurance Broker Platform (IBP).",
                highlights: [
                    "I built reusable components that validate form entries as brokers type.",
                    "I work with backend developers to connect the interface to the platform’s data.",
                    "I designed and built Taheiya’s website in React.",
                ],
            },
            {
                title: "Data analyst and software developer",
                company: "Freelance",
                period: "Dec 2022 – Sep 2024",
                companyLogo: freelance,
                description:
                    "I built Power BI dashboards and Excel reports for clients across 3+ data analysis projects.",
                highlights: [
                    "I used SQL to clean and analyze the data behind the reports.",
                    "I also built two company websites in React and a shopping app with Flutter and Firebase.",
                ],
            },
            {
                title: "Software developer (co-op)",
                company: "Quantum Security Systems",
                period: "Feb 2023 – May 2023",
                companyLogo: quantum,
                description:
                    "I worked with the cybersecurity team to automate parts of its incident response process.",
                highlights: [
                    "I wrote Python scripts to flag spam emails for the team.",
                ],
            },
        ],
        education: [
            {
                degree: "Bachelor of Information Technology and Computing",
                institution: "Arab Open University",
                period: "2019 – 2023",
                institutionLogo: aouLogo,
                credentialUrl: "",
                credentialFile: AOUCert,
                description: ""
            }
        ],
        courses: [
            {
              title: "Microsoft Power BI Data Analyst",
              platform: "Coursera",
              date: "May 2025",
              hours: 160,
              platformLogo: coursera,
              credentialUrl: "https://coursera.org/verify/professional-cert/R59TIKSCVHZP",
              credentialFile: powerbicoursera,
              description: "I prepared data in Power Query, built data models and wrote DAX measures for Power BI reports."
            },
            {
              title: "Data Analyst Virtual Experience",
              platform: "Misk",
              date: "Jun 2025",
              hours: 7,
              platformLogo: misk,
              credentialUrl: "",
              credentialFile: miskvirtual,
              description: "I analyzed data in Excel and Power BI during a virtual work simulation with STC."
            },
            {
              title: "Associate Data Analyst in SQL",
              platform: "DataCamp",
              date: "Dec 2024",
              hours: 39,
              platformLogo: datacamp,
              credentialUrl: "https://www.datacamp.com/completed/statement-of-accomplishment/track/2f2787534b1ef4f4d175d0dba44a3c3f95ab9493",
              credentialFile: advancedSQL,
              description: "I used joins, subqueries and common table expressions to analyze data across tables."
            },
            {
              title: "Data Analyst in Power BI",
              platform: "DataCamp",
              date: "Feb 2025",
              hours: 50,
              platformLogo: datacamp,
              credentialUrl: "https://www.datacamp.com/completed/statement-of-accomplishment/track/be6f39662e566316bdfb5e038075817b46681ee0",
              credentialFile: dataCampPowerBi,
              description: "I built interactive reports with Power BI and calculated metrics in DAX."
            },
            {
              title: "Data Analyst in Python",
              platform: "DataCamp",
              date: "Mar 2025",
              hours: 36,
              platformLogo: datacamp,
              credentialUrl: "https://www.datacamp.com/completed/statement-of-accomplishment/track/33d7166c8a5de4d29cc7fd0fa00d2ec997535495",
              credentialFile: dataCampPython,
              description: "I cleaned data in pandas and plotted results with Matplotlib and Seaborn."
            },
          ]
          
    },
    ar: {
        workExperience: [
            {
                title: "مطور واجهات أمامية",
                company: "تهيئة لتقنية نظم المعلومات",
                period: "سبتمبر 2024 – حتى الآن",
                companyLogo: taheiya,
                description:
                  "أطوّر واجهات منصة وساطة التأمين (IBP) في شركة تهيئة باستخدام React.",
                highlights: [
                  "طوّرت مكوّنات قابلة لإعادة الاستخدام تتحقق من صحة البيانات أثناء إدخالها في النماذج.",
                  "أتعاون مع مطوّري الأنظمة الخلفية لربط الواجهات ببيانات المنصة.",
                  "صمّمت موقع تهيئة وطوّرته باستخدام React.",
                ],
            },
            {
              title: "محلل بيانات ومطور برمجيات",
              company: "عمل حر",
              period: "ديسمبر 2022 – سبتمبر 2024",
              companyLogo: freelance,
              description:
                "أنشأت لعملائي لوحات معلومات في Power BI وتقارير في Excel ضمن ثلاثة مشاريع على الأقل لتحليل البيانات.",
              highlights: [
                "استخدمت SQL لتنظيف البيانات التي اعتمدت عليها التقارير وتحليلها.",
                "طوّرت أيضًا موقعين لشركتين باستخدام React وتطبيقًا للتسوق باستخدام Flutter وFirebase.",
              ],
            },          
            {
                title: "مطور برمجيات – تدريب تعاوني",
                company: "نظم الأمن الكمومي",
                period: "فبراير 2023 – مايو 2023",
                companyLogo: quantum,
                description:
                  "تعاونت مع فريق الأمن السيبراني لأتمتة بعض خطوات الاستجابة للحوادث.",
                highlights: [
                  "كتبت برامج بلغة Python لاكتشاف رسائل البريد المزعج تلقائيًا.",
                ],
            },
          ],
          education: [
            {
                degree: "بكالوريوس في تقنية المعلومات والحوسبة",
                institution: "الجامعة العربية المفتوحة",
                period: "2019 – 2023",
                institutionLogo: aouLogo,
                credentialUrl: "",
                credentialFile: AOUCert,
                description: ""
            }
        ],
        courses: [
            {
              title: "محلل بيانات Microsoft Power BI",
              platform: "Coursera",
              date: "مايو 2025",
              hours: 160,
              platformLogo: coursera,
              credentialUrl: "https://coursera.org/verify/professional-cert/R59TIKSCVHZP",
              credentialFile: powerbicoursera,
              description: "جهّزت البيانات في Power Query وبنيت نماذج بيانات وكتبت مقاييس بلغة DAX لتقارير Power BI."
            },
            {
              title: "الخبرة الافتراضية كمحلل بيانات",
              platform: "مسك",
              date: "يونيو 2025",
              hours: 7,
              platformLogo: misk,
              credentialUrl: "",
              credentialFile: miskvirtual,
              description: "حلّلت البيانات باستخدام Excel وPower BI ضمن تجربة عمل افتراضية مع STC."
            },
            {
              title: "محلل بيانات مشارك في SQL",
              platform: "DataCamp",
              date: "ديسمبر 2024",
              hours: 39,
              platformLogo: datacamp,
              credentialUrl: "https://www.datacamp.com/completed/statement-of-accomplishment/track/2f2787534b1ef4f4d175d0dba44a3c3f95ab9493",
              credentialFile: advancedSQL,
              description: "استخدمت عمليات الربط والاستعلامات الفرعية وتعبيرات الجداول المشتركة لتحليل بيانات من عدة جداول."
            },
            {
              title: "محلل بيانات باستخدام Power BI",
              platform: "DataCamp",
              date: "فبراير 2025",
              hours: 50,
              platformLogo: datacamp,
              credentialUrl: "https://www.datacamp.com/completed/statement-of-accomplishment/track/be6f39662e566316bdfb5e038075817b46681ee0",
              credentialFile: dataCampPowerBi,
              description: "أنشأت تقارير تفاعلية في Power BI وحسبت المؤشرات باستخدام DAX."
            },
            {
              title: "محلل بيانات باستخدام Python",
              platform: "DataCamp",
              date: "مارس 2025",
              hours: 36,
              platformLogo: datacamp,
              credentialUrl: "https://www.datacamp.com/completed/statement-of-accomplishment/track/33d7166c8a5de4d29cc7fd0fa00d2ec997535495",
              credentialFile: dataCampPython,
              description: "نظّفت البيانات باستخدام pandas وعرضت النتائج في رسوم بيانية باستخدام Matplotlib وSeaborn."
            },
          ]
          
    }
};

export const useResumeData = () => {
    const { language } = useLanguage();
    return resumeData[language];
};
