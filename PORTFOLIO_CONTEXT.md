# Portfolio — verified content and Codex handoff (revision 2)

Use this file as the content source for the existing Take Care-inspired portfolio. It supersedes earlier portfolio context. Sources: three supplied CVs (DS/AI/ML, Fullstack Dev, MT), owner corrections, original `portfolio-source.zip`, HaloIna notebook `AI_Final_Jeeva_5_Model_(2).ipynb`, and supplied YOLO26 proposal. Preserve the user's current working tree; the ZIP is a snapshot, not necessarily current. Do not copy this whole document into visible website content. English copy only, concise, achievement-oriented, no semicolons in public prose.

## Phase 1 — populate existing sections

Inspect current repository, git status, and Next.js local documentation per AGENTS.md. Keep existing Take Care aesthetic, cinematic gallery, newspaper, vinyl sleeves, brass plaques and leather organization tags, layout, colors, typography, animations and responsive behavior. No new dependencies, redesign, or unrelated changes. Work on the existing About, Projects, Experience and Contact. Existing files in snapshot:
- `src/components/about/About.tsx`
- `src/components/projects/projectData.ts`, `Projects.tsx`, `ProjectDetail.tsx`, `IMAGE-GUIDE.md`
- `src/components/experience/experienceData.ts`, `Experience.tsx`
- `src/components/contact/contactData.ts`, `Contact.tsx`
- `src/app/page.tsx` mounts Navbar, Hero, About, Projects, Experience, Contact.

Fill four existing project entries and add Transkudamas88 using its verified cover. Keep the remaining two released project entries ready in this context until real artwork is supplied or found in the current repository. Do not invent assets or years. If adding a project without a known year, use an optional year and conditionally render it, or report it as pending. Preserve existing project years as legacy metadata but note that they have not been reconfirmed; don't silently change them. Keep existing web/ai filters and detail navigation. If phase 1 needs a visual change (multiple work plaques, six organization tags, missing gallery handling), make only minimal changes required to keep the existing design usable, or report the needed change for owner review if it would alter layout substantially. Existing single work plaque: populate DISKOMINFOSAN first, retain Dhurva in About and prepare second entry in data; propose a second matching plaque or selector before substantially changing the layout. Organization data can contain all six real entries, use existing tags if they fit. Do not invent photos. Preserve existing valid images and guard against empty galleries and empty organization arrays. No dead external links or fake demos. Add verified live URLs to typed data (optional `liveUrl`) and show a simple matching link in project detail if feasible without redesign. No link on unreleased projects. Do not implement a new vinyl layout or separate detail route without review.

## Identity and About

Fauzan Althaf Rianto. Dual positioning: Software Engineer & AI/ML Engineer. AI-specific role: Co-Founder, AI/ML Engineer & Researcher at Dhurva Tech. Software-specific role: Co-Founder & Full-Stack Developer. Leadership is supporting evidence, not a third primary title. Bachelor of Information Technology, Universitas Muhammadiyah Yogyakarta, Sep 2022–Sep 2026, GPA 3.56/4.00, Cum Laude, specialization in Data Science (AI CV). Indonesian native, English intermediate. CV MT lists Purwakarta, West Java, as location; snapshot contact says Yogyakarta. Keep existing contact location until owner decides which public base to use.

Suggested three-line newspaper headline (copy only, preserve masthead):
BUILDING SOFTWARE. / ENGINEERING / INTELLIGENCE.

Suggested About article (first person):
I'm an Information Technology graduate and Co-Founder of Dhurva Tech, working at the intersection of software engineering and applied AI. I build digital products from business requirements to production, combining full-stack development with machine learning research and deployment.
My work spans web platforms, predictive modeling, natural language processing, generative AI, and computer vision research. I am interested in turning rigorous experimentation into practical systems that solve real-world problems.
Keep the existing Education block and add Cum Laude where appropriate. Use certifications and research details in their own future sections, not a long About article.

## Work experience (2 entries)

### Dhurva Tech — Yogyakarta, Indonesia | May 2026–Present
Role: Co-Founder | Full-Stack Developer & AI/ML Engineer. AI-focused title may be Co-Founder, AI/ML Engineer & Researcher. https://www.dhurvatech.com
Suggested summary: Co-founded a software house and coordinated a four-person team, delivering three client web applications from requirements to production in an average of two to four weeks per project. Led the machine learning development of HaloIna, benchmarking six classifiers and achieving a mean ROC-AUC of 0.856 in the final recorded experiment. Integrated the selected model into a live healthcare workflow and am currently designing YOLO26-based computer vision research.
Additional details for future detail view: requirements analysis, stack selection, UI/API/database development, deployment on VPS or Vercel, project planning, task allocation, client communication, technical reports, resource and feasibility evaluation. Do not attribute independent thesis or DocuMind to Dhurva without confirmation.

### DISKOMINFOSAN Kota Yogyakarta | Nov 2025–Jan 2026 | Yogyakarta, Indonesia
Role: Full-Stack Web Developer Intern. Official name: Dinas Komunikasi Informatika dan Persandian Kota Yogyakarta.
Suggested summary: Built a multi-role Bug Reporting & Handling System prototype for municipal applications in a three-person team. Implemented database and API workflows, Next.js interfaces, Google OAuth, and access control for four roles, supporting report tracking, dashboard statistics, search, filtering, and export.
Stack: Next.js, TypeScript, Express.js, MySQL, Prisma ORM, Google OAuth. Roles: Reporter, Production Team Lead, Admin, Superadmin. Owned Reporter, Production Team Lead and Admin modules. Participated in requirements meetings, progress reporting and documentation. Do not claim deployment in production for this prototype.

## Projects (7 total)

Released: HaloIna, Bali Cakrawala Geosurvey, Transkudamas88, DocuMind ID, Dhurva Tech Company Website. Unreleased: JudiJadiRugi, MyUnires UMY. Release status independent of web/ai scope. Preserve actual brand artwork on released sleeves, existing unreleased artwork on thesis/capstone. The previously discussed vertical, one-project-at-a-time vinyl experience is a separate design direction; snapshot currently has a catalog with web/ai filters. Do not silently redesign it.

### HaloIna — released | AI | Full-Stack & ML Developer
URL: https://haloina.life
Cover: `/images/projects/haloina/haloina-cover.webp`; gallery: `/images/projects/haloina/haloina1.png`, `/images/projects/haloina/haloina3.png` (preserve existing labels).
Description: An AI-powered healthcare web application that supports early postpartum depression risk screening and helps patients locate nearby community health centers. It connects patients, midwives, and super admins through role-based workflows.
Detail: Developed an end-to-end machine learning pipeline and benchmarked six classifiers. Logistic Regression achieved a mean ROC-AUC of 0.856 in the final recorded experiment and was integrated through FastAPI into a live application supporting more than 100 mother records.
Stack: Python, Scikit-learn, Pandas, NumPy, React, TypeScript, Vite, Tailwind CSS, FastAPI, MySQL, Prisma ORM, Google Maps API, Ubuntu VPS, Nginx, Uvicorn, Joblib.
AI detail reference (for future extended case study, not necessarily all in short card): CV reports 3,000+ source IFLS records, 77.6:22.4 class imbalance, SHAP feature selection and Optuna tuning. Original dataset and tuning/SHAP experiment code are not included in final notebook, so do not claim these were independently verified. Notebook has 16 final features, ordinal/binary encoding, regional grouping and one-hot encoding, numerical median imputation and StandardScaler. A categorical most-frequent imputation/OneHotEncoder branch is defined but may be empty after manual encoding. Borderline-SMOTE is applied in each of six training pipelines with model-specific weighting where applicable. Six models: Logistic Regression, Random Forest, CatBoost, XGBoost, SVM, KNN. Final recorded evaluation uses Stratified 5-Fold CV (not CV's 20-fold); per-model thresholds are preselected, LR threshold 0.57. Saved output: mean ROC-AUC 0.8560, OOF ROC-AUC 0.8566, mean accuracy 81.93%, precision 58.15%, recall 70.77%, F1 63.56%. Other mean ROC-AUC: RF 0.8507, CatBoost 0.8474, XGBoost 0.8432, SVM 0.8428, KNN 0.8250. SHAP stability procedure (5 folds x 5 repeats, top 15, present in at least 15/25) described by notebook comments, not executed in this notebook. Final LR pipeline refitted and exported with Joblib. These are saved experimental results, not independently reproduced or clinical validation. Do not equate screening with diagnosis. Keep raw 3,000+ source data distinct from final training cohort, whose size needs clarification. Avoid implying nested CV or external validation.

### Bali Cakrawala Geosurvey — released | web | Full-Stack Web Developer
URL: https://www.balicakrawalageosurvey.com
Cover: preserve existing `cakrawala_brand_cover_1795704376397.jpg` import. No verified gallery screenshots in snapshot.
Description: A responsive company website for a surveying and mapping business, presenting services, company information, and a dynamic product catalog.
Detail: Built an authenticated admin dashboard with CRUD workflows, allowing the client to manage website content and product listings independently. Integrated a WhatsApp inquiry flow for direct customer communication.
Stack: Laravel 12 (CV and snapshot), PHP, Blade, Vite, MySQL (owner confirmed), Eloquent ORM. Replace legacy SQLite tag.

### Transkudamas88 Jakarta — released | web | Full-Stack Developer
URL: https://www.transkudamas88.com
Cover: `/images/projects/transkudamas/transkudamas88-cover.webp`. Year and gallery screenshots not confirmed.
Description: A responsive website for a chauffeur-driven car rental business in Depok, showcasing services, its vehicle fleet, and contact channels.
Detail: Developed a Next.js frontend and PHP/MySQL backend for a dynamic vehicle catalog, enabling the client to manage fleet listings. Deployed the frontend on Vercel.
Stack: Next.js, Tailwind CSS, PHP, MySQL, Vercel.

### DocuMind ID — released | AI | Developer
URL: https://documind-id.vercel.app/
Description: A document question-answering application for Indonesian-language documents, allowing users to retrieve information through natural-language queries.
Detail: Built a full-stack Next.js application with a retrieval-augmented generation pipeline and Google Gemini API to generate context-grounded answers from relevant document content.
Stack: Next.js (full-stack, owner confirmed), Gemini API, LLM, RAG. Do not invent vector database, embedding model, additional backend, accuracy, or performance. Year and real cover/gallery assets pending.

### Dhurva Tech Company Website — released | web | Full-Stack Developer
URL: https://www.dhurvatech.com
Description: The official website of a software house showcasing software, web and AI/ML development services and a dynamic project portfolio.
Detail: Built a responsive React frontend and PHP/MySQL backend for admin-managed portfolio content. Implemented a Git Hook-based deployment workflow, Vercel hosting for the frontend, and SEO using React Helmet.
Stack: React, Vite, TypeScript, Tailwind CSS, PHP, MySQL, Vercel, React Helmet, Git Hooks. Year and real cover/gallery assets pending.

### JudiJadiRugi — unreleased | AI | Independent Full-Stack & ML Developer
Cover: existing `judijadirugi_brand_cover_1795704378045.jpg` import; gallery `/assets/aistudio/image_6595af86.png` exists in snapshot; retain only valid screenshots and label placeholders appropriately. No live URL.
Description: A web-based system for detecting online gambling promotional comments on YouTube, combining NLP classification with a human-in-the-loop feedback workflow.
Detail: Independently built a preprocessing and classification pipeline using 10,230 comments, character normalization, obfuscation handling, and TF-IDF features. Logistic Regression outperformed XGBoost, reaching 97.80% accuracy and 97.30% F1-score. Admins review user-submitted corrections before they become labeled data.
Stack: Python, Scikit-learn, TF-IDF, Logistic Regression, XGBoost, FastAPI, Next.js, PostgreSQL, Prisma ORM, YouTube Data API. Redis/Docker are prior project context, not explicitly verified by these project CV entries; only add once confirmed. Metrics from latest AI CV: accuracy 97.80%, precision 98.18%, recall 96.43%, F1 97.30%. This replaces snapshot's 97.85% for consistency with supplied CV and MagangHub; original thesis results may differ by experiment, so flag discrepancy and don't present metrics as independently verified. Dataset count confirmed by owner. Do not claim automated deletion or moderation of comments.

### MyUnires UMY — unreleased | web | Full-Stack Developer
Cover: existing `myunires_brand_cover_1795704378165.jpg` import. No live URL or verified gallery screenshots.
Description: A student residence management platform for Universitas Muhammadiyah Yogyakarta, supporting Quran memorization tracking, assignments, scoring, leaderboards, learning materials, and residence administration.
Detail: Collaborated in a four-person team to build four role-based workflows for residents, assistant supervisors, supervisors, and admins, including campus email authentication and structured database workflows. Recognized as a Top 10 Capstone Project.
Stack: Next.js, React, TypeScript, Tailwind CSS, Express.js, Prisma ORM, MySQL.

## Organization experience (6 entries)

Use concise English summaries and unique ids. Location Yogyakarta, Indonesia as applicable. Source: MT CV. Preserve leather tag styling. No unverified photos.
- `kmti-psdm`: Keluarga Mahasiswa Teknologi Informasi | Head of Student Resource Development | Nov 2024–Nov 2025. Led a 13-member division, planned and executed eight work programs, delegated program ownership, and achieved 100% of defined KPIs and CSFs.
- `it-specta-steering`: IT Specta UMY | Steering Committee | Jan–Jun 2025. Supported stakeholder coordination and delivery of a Fun Run attended by 300+ participants. Event sponsorship included Gojek, Bengbeng Drink, Sari Gandum, Koat Kopi, Decathlon and Granesia; do not claim personally securing sponsorships.
- `it-specta-event`: IT Specta UMY | Head of Event Division | Jan–Jun 2024. Led a ten-member team delivering four major programs, coordinated speakers, vendors and university stakeholders, and managed an approximately IDR 40 million event budget. Exceeded the national seminar attendance target by approximately 17%, reaching 175+ participants against a target of 150.
- `kmti-kastrad`: Keluarga Mahasiswa Teknologi Informasi | Staff of Strategic Studies and Advocacy (KASTRAD) | Nov 2023–Nov 2024. Coordinated internal study activities and program sessions.
- `mataf-event`: Mataf Teknik UMY 2023 | Staff of Event Division | May–Sep 2023. Coordinated event-day activities, rundown, crew readiness, and cross-division execution.
- `kmti-iptek`: Keluarga Mahasiswa Teknologi Informasi | Staff of Science and Technology (IPTEK) | Nov 2022–Jun 2023. Planned internal activities and community engagement programs.

## Contact

Keep verified existing public email, GitHub and contact layout. Add LinkedIn https://www.linkedin.com/in/fauzanaltr/. GitHub https://github.com/Jantopthegreat. Dhurva website https://www.dhurvatech.com. No personal phone number or other social accounts published without owner approval. Keep existing location until confirmed.

## Phase 2 — content ready, design approval pending

Do not mount new sections in phase 1. Discuss design separately for Research, Certifications, and Tech Stack. Existing hero certification hotspot points to #certifications, which has no target in snapshot. Fix when the approved certifications section is mounted (or report the current dead anchor).

### Research and publications
- **Evaluating the Effect of Training Dataset Size on Random Forest Performance in Heart Disease Prediction Using Multi-Institutional Data** — Accepted for presentation at IEEE IoTaIS 2026. Research on the influence of training dataset size on Random Forest performance. No confirmed DOI, publication or completed presentation claim, no invented numerical outcomes.
- **Analyzing Factors Behind Logistic Regression's Superiority over XGBoost in Detecting Online Gambling Promotional Comments** — Submitted to ICELTICS (International Conference on Electrical Engineering and Informatics). Comparative NLP research. Not accepted or published unless owner confirms.
- **Coconut Harvest Readiness Detection Using YOLO26** — Ongoing research. Three proposed contributions, not implemented or experimentally validated claims: Illumination-Decoupled Multi-Task Learning (maturity detection and illumination estimation, light-invariant representations), Visibility-Aware Surface Feature Learning (object detection, maturity classification, visible-surface estimation under occlusion), Instance-to-Bunch Hierarchical Multi-Task Learning (instance-level and bunch-level maturity and harvest readiness with cross-task consistency). Keep original names. No claim all modules integrated, tested, novel globally, or achieving performance. Use proposed architectures wording.
- Government AI Redaction / MKRI: keep private and omit from public content unless explicitly approved.

### Certifications
- Certified Associate Data Scientist (CADS) — Badan Nasional Sertifikasi Profesi (BNSP). Issued March 17, 2026, and expires March 17, 2029. National competency certification in data processing, statistical analysis, and applied machine learning. Portrait certificate at `/certifications/bnsp-cads.webp`.
- IT Specialist – Artificial Intelligence (ITS-AI) — Certiport (Pearson VUE). Issued June 4, 2026, and expires June 4, 2031. International certification covering AI concepts, machine learning, data processing, and responsible AI practices. Landscape certificate at `/certifications/certiport-its-ai.webp`. Official verification portal at https://verify.certiport.com.

### Skills (grouped, not claims of mastery)
Programming: Python, SQL, JavaScript, TypeScript, PHP, Java.
Frontend: React, Next.js, Vite, Tailwind CSS, Vue.js, HTML, CSS, Blade, Filament.
Backend: Express.js, FastAPI, Laravel, NestJS, REST APIs.
Data and ORM: MySQL, PostgreSQL, Firebase, Prisma ORM, Eloquent ORM.
ML/data: Scikit-learn, Pandas, NumPy, Logistic Regression, Random Forest, XGBoost, CatBoost, KNN, SVM, TF-IDF, SMOTE/Borderline-SMOTE, SHAP, Optuna, data preprocessing, model evaluation, hyperparameter and threshold tuning.
Applied AI: NLP, LLM, RAG, Gemini API, computer vision research. YOLO26 is proposed architecture research. PyTorch is listed in AI CV but owner cannot recall use; do not claim proficiency or project implementation until verified. No unsupported TensorFlow, OpenCV, Agentic AI, industrial edge deployment or PLC claims.
Integration: Google OAuth, JWT, NextAuth, Google Maps API, YouTube Data API.
Infrastructure: Ubuntu VPS, Nginx, Uvicorn, Vercel, Docker, Redis (CV skills, don't attribute to specific project without verification), Git/GitHub, Google Colab.
Leadership and business skills: show through measurable experience, not a generic skill wall.

## Final checks / report

Inspect diff, preserve uncommitted work, run `npm run lint`, `npx tsc --noEmit`, and `npm run build` (or existing package manager equivalents) if dependencies available. Verify project gallery navigation (including empty/one slide), filters, valid hrefs, keyboard interactions, responsive layout, and organization selection. Do not claim a check ran if not executed. Do not commit, push or deploy without explicit permission. Report changed files and unresolved content/assets. Outstanding: DocuMind and Dhurva covers, additional screenshots and organization photos, dates for new projects, public base location, precise original thesis experiment reconciliation, and final HaloIna training cohort. Never copy the source CV PDFs, raw notebook or sensitive dataset into the public repository.
