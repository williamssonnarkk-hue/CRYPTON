import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Event from './models/Event.js';
import Roadmap from './models/Roadmap.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const eventsData = [
  {
    title: 'IEEE CTF Competition 2024',
    description: 'Join the IEEE CTF competition and test your cybersecurity skills against the best. Solve challenges, capture flags, and win exciting prizes!',
    link: 'https://unstop.com/o/WJipknV',
    category: 'hackathon',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800'
  },
  {
    title: 'HackTheBox Cyber Apocalypse',
    description: 'The ultimate hacking challenge! Participate in one of the largest CTF competitions worldwide with thousands of participants.',
    link: 'https://unstop.com/o/tE1R36r',
    category: 'hackathon',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800'
  },
  {
    title: 'Google Cloud Security Challenge',
    description: 'Master cloud security concepts and compete with teams from around the world in this exciting hackathon.',
    link: 'https://unstop.com/o/YopAm7a',
    category: 'hackathon',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800'
  },
  {
    title: 'PicoCTF 2024',
    description: 'Beginner-friendly CTF competition perfect for students new to cybersecurity. Learn while you compete!',
    link: 'https://unstop.com/o/MW6mE2v',
    category: 'ctf',
    imageUrl: 'https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=800'
  },
  {
    title: 'SANS NetWars Tournament',
    description: 'Advanced CTF competition focusing on real-world security scenarios. Test your skills in network security and incident response.',
    link: 'https://unstop.com/o/7dmK4xw',
    category: 'ctf',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800'
  },
  {
    title: 'Cybersecurity Awareness CTF',
    description: 'Learn about common security vulnerabilities and how to exploit them ethically in this educational CTF event.',
    link: 'https://unstop.com/o/YopAm7a',
    category: 'ctf',
    imageUrl: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800'
  }
];

const roadmapsData = [
  {
    roleCategory: 'Red Team',
    roleName: 'Penetration Tester',
    description: 'A penetration tester simulates cyber attacks to identify vulnerabilities in systems, networks, and applications.',
    skills: ['Network scanning', 'Exploitation', 'Web application testing', 'Social engineering', 'Report writing', 'Scripting (Python, Bash)', 'Metasploit', 'Burp Suite'],
    certifications: ['CEH (Certified Ethical Hacker)', 'OSCP (Offensive Security Certified Professional)', 'GPEN (GIAC Penetration Tester)', 'CompTIA PenTest+'],
    difficulty: 'Intermediate',
    timelineMonths: 12,
    learningPath: [
      { step: 1, title: 'Networking Fundamentals', description: 'Learn TCP/IP, OSI model, and network protocols', duration: '2 months' },
      { step: 2, title: 'Linux and Scripting', description: 'Master Linux command line and scripting languages', duration: '2 months' },
      { step: 3, title: 'Web Application Security', description: 'Study OWASP Top 10 and web vulnerabilities', duration: '3 months' },
      { step: 4, title: 'Penetration Testing Tools', description: 'Practice with Metasploit, Nmap, Burp Suite', duration: '3 months' },
      { step: 5, title: 'Certification Prep', description: 'Prepare for CEH and OSCP certifications', duration: '2 months' }
    ]
  },
  {
    roleCategory: 'Red Team',
    roleName: 'Red Team Operator',
    description: 'Conducts sophisticated adversary simulations to test an organization\'s detection and response capabilities.',
    skills: ['Advanced exploitation', 'Post-exploitation', 'Command & Control', 'Persistence techniques', 'Evasion techniques', 'Active Directory attacks', 'Custom tool development'],
    certifications: ['CRTO (Certified Red Team Operator)', 'CEH', 'Splunk Expert', 'OSCP'],
    difficulty: 'Advanced',
    timelineMonths: 18,
    learningPath: [
      { step: 1, title: 'Penetration Testing Foundation', description: 'Master penetration testing basics', duration: '4 months' },
      { step: 2, title: 'Advanced Exploitation', description: 'Learn advanced exploitation techniques', duration: '4 months' },
      { step: 3, title: 'Red Team Operations', description: 'Study red team tactics and procedures', duration: '6 months' },
      { step: 4, title: 'Evasion & Persistence', description: 'Master evasion and persistence techniques', duration: '4 months' }
    ]
  },
  {
    roleCategory: 'Red Team',
    roleName: 'Ethical Hacker',
    description: 'Identifies security weaknesses by thinking like a malicious hacker but working within legal and ethical boundaries.',
    skills: ['Vulnerability assessment', 'Exploitation techniques', 'Security tools', 'Ethical hacking methodologies', 'Compliance knowledge'],
    certifications: ['CEH', 'EC-Council Certified Security Analyst (ECSA)', 'LPT (Licensed Penetration Tester)'],
    difficulty: 'Intermediate',
    timelineMonths: 10,
    learningPath: [
      { step: 1, title: 'Security Fundamentals', description: 'Learn core security concepts', duration: '2 months' },
      { step: 2, title: 'Ethical Hacking Tools', description: 'Master ethical hacking tools and techniques', duration: '4 months' },
      { step: 3, title: 'CEH Certification', description: 'Prepare for and obtain CEH certification', duration: '4 months' }
    ]
  },
  {
    roleCategory: 'Red Team',
    roleName: 'Exploit Developer',
    description: 'Develops custom exploits for discovered vulnerabilities to demonstrate their severity and impact.',
    skills: ['Assembly language', 'Reverse engineering', 'Buffer overflow exploitation', 'Shellcode development', 'Fuzzing', 'IDA Pro/Ghidra', 'Debuggers (GDB, WinDbg)'],
    certifications: ['OSCP', 'GPEN', 'OSCE (Offensive Security Certified Expert)', 'GXPN (GIAC Exploit Researcher and Advanced Penetration Tester)'],
    difficulty: 'Advanced',
    timelineMonths: 24,
    learningPath: [
      { step: 1, title: 'Programming Fundamentals', description: 'Master C/C++ and assembly language', duration: '6 months' },
      { step: 2, title: 'Reverse Engineering', description: 'Learn reverse engineering techniques', duration: '6 months' },
      { step: 3, title: 'Exploit Development', description: 'Study exploit development methodologies', duration: '8 months' },
      { step: 4, title: 'Advanced Exploitation', description: 'Master advanced exploitation techniques', duration: '4 months' }
    ]
  },
  {
    roleCategory: 'Blue Team',
    roleName: 'SOC Analyst L1',
    description: 'Entry-level position monitoring security alerts and responding to incidents in a Security Operations Center.',
    skills: ['SIEM tools', 'Log analysis', 'Incident triage', 'Basic threat analysis', 'Security monitoring', 'Ticketing systems'],
    certifications: ['CompTIA Security+', 'CompTIA CySA+', 'GCIH (GIAC Certified Incident Handler)', 'CEH'],
    difficulty: 'Fresher Friendly',
    timelineMonths: 6,
    learningPath: [
      { step: 1, title: 'Security Basics', description: 'Learn fundamental security concepts', duration: '2 months' },
      { step: 2, title: 'SIEM Tools', description: 'Get hands-on with SIEM platforms', duration: '2 months' },
      { step: 3, title: 'Incident Response Basics', description: 'Learn incident response procedures', duration: '2 months' }
    ]
  },
  {
    roleCategory: 'Blue Team',
    roleName: 'SOC Analyst L2',
    description: 'Mid-level SOC analyst handling complex security incidents and conducting deeper analysis.',
    skills: ['Advanced threat hunting', 'Malware analysis basics', 'Forensics', 'Threat intelligence', 'SIEM tuning', 'Python scripting'],
    certifications: ['CompTIA CySA+', 'GCIH', 'CEH', 'GCIA (GIAC Certified Intrusion Analyst)'],
    difficulty: 'Intermediate',
    timelineMonths: 12,
    learningPath: [
      { step: 1, title: 'SOC L1 Experience', description: 'Gain experience as L1 analyst', duration: '6 months' },
      { step: 2, title: 'Advanced Analysis', description: 'Learn advanced threat analysis techniques', duration: '4 months' },
      { step: 3, title: 'Threat Hunting', description: 'Master proactive threat hunting', duration: '2 months' }
    ]
  },
  {
    roleCategory: 'Blue Team',
    roleName: 'SOC Analyst L3',
    description: 'Senior SOC analyst leading incident response efforts and mentoring junior analysts.',
    skills: ['Advanced threat hunting', 'Incident response leadership', 'Threat intelligence analysis', 'Security automation', 'Team leadership', 'Advanced forensics'],
    certifications: ['GCIH', 'GCFA (GIAC Certified Forensic Analyst)', 'CISSP', 'CEH'],
    difficulty: 'Advanced',
    timelineMonths: 24,
    learningPath: [
      { step: 1, title: 'SOC L2 Experience', description: 'Extensive experience as L2 analyst', duration: '12 months' },
      { step: 2, title: 'Leadership Skills', description: 'Develop team leadership capabilities', duration: '6 months' },
      { step: 3, title: 'Advanced Specialization', description: 'Master advanced security analysis', duration: '6 months' }
    ]
  },
  {
    roleCategory: 'Blue Team',
    roleName: 'Security Analyst',
    description: 'Analyzes security threats, implements security measures, and ensures organizational security posture.',
    skills: ['Vulnerability management', 'Risk assessment', 'Security tools', 'Compliance frameworks', 'Security policies', 'Threat intelligence'],
    certifications: ['CompTIA Security+', 'GIAC Security Essentials (GSEC)', 'CEH', 'CISSP'],
    difficulty: 'Intermediate',
    timelineMonths: 10,
    learningPath: [
      { step: 1, title: 'Security Fundamentals', description: 'Build strong security foundation', duration: '3 months' },
      { step: 2, title: 'Security Tools', description: 'Master security analysis tools', duration: '4 months' },
      { step: 3, title: 'Risk Management', description: 'Learn risk assessment and management', duration: '3 months' }
    ]
  },
  {
    roleCategory: 'Blue Team',
    roleName: 'Incident Response Analyst',
    description: 'Responds to security incidents, contains threats, and performs forensic analysis.',
    skills: ['Digital forensics', 'Malware analysis', 'Incident handling procedures', 'Memory forensics', 'Network forensics', 'Root cause analysis'],
    certifications: ['GCIH', 'ECIH (EC-Council Certified Incident Handler)', 'CEH', 'GIAC Certified Incident Handler'],
    difficulty: 'Intermediate',
    timelineMonths: 12,
    learningPath: [
      { step: 1, title: 'Incident Response Fundamentals', description: 'Learn IR methodologies and frameworks', duration: '3 months' },
      { step: 2, title: 'Forensics Tools', description: 'Master forensic analysis tools', duration: '4 months' },
      { step: 3, title: 'Advanced IR', description: 'Handle complex incident scenarios', duration: '5 months' }
    ]
  },
  {
    roleCategory: 'Blue Team',
    roleName: 'SIEM Analyst',
    description: 'Specializes in Security Information and Event Management systems for threat detection and analysis.',
    skills: ['SIEM platforms (Splunk, QRadar, ArcSight)', 'Log correlation', 'Use case development', 'Alert tuning', 'Dashboard creation', 'SPL/Query languages'],
    certifications: ['CompTIA Security+', 'Splunk Admin Certified', 'ArcSight Certified', 'QRadar Certified'],
    difficulty: 'Intermediate',
    timelineMonths: 10,
    learningPath: [
      { step: 1, title: 'SIEM Basics', description: 'Understand SIEM architecture and concepts', duration: '2 months' },
      { step: 2, title: 'Platform Mastery', description: 'Deep dive into specific SIEM platform', duration: '5 months' },
      { step: 3, title: 'Advanced Use Cases', description: 'Develop complex detection use cases', duration: '3 months' }
    ]
  },
  {
    roleCategory: 'Cloud Security',
    roleName: 'Cloud Security Specialist',
    description: 'Focuses on securing cloud infrastructure and services across various cloud platforms.',
    skills: ['Cloud platforms (AWS, Azure, GCP)', 'Cloud security tools', 'IAM', 'Cloud compliance', 'Container security', 'Serverless security'],
    certifications: ['AWS Security Fundamentals', 'Azure AZ-500', 'Google Cloud Security', 'CCSP (Certified Cloud Security Professional)'],
    difficulty: 'Fresher Friendly',
    timelineMonths: 8,
    learningPath: [
      { step: 1, title: 'Cloud Fundamentals', description: 'Learn cloud computing basics', duration: '2 months' },
      { step: 2, title: 'Cloud Security Principles', description: 'Study cloud security best practices', duration: '3 months' },
      { step: 3, title: 'Platform Certification', description: 'Get certified in a cloud platform', duration: '3 months' }
    ]
  },
  {
    roleCategory: 'Cloud Security',
    roleName: 'Cloud Security Engineer',
    description: 'Designs and implements security solutions for cloud infrastructure and applications.',
    skills: ['Infrastructure as Code', 'Cloud security architecture', 'DevSecOps', 'Kubernetes security', 'Cloud monitoring', 'Automation'],
    certifications: ['AWS Security Professional', 'Azure AZ-500', 'GCP Cloud Security', 'CCSP'],
    difficulty: 'Intermediate',
    timelineMonths: 14,
    learningPath: [
      { step: 1, title: 'Cloud Infrastructure', description: 'Master cloud infrastructure concepts', duration: '4 months' },
      { step: 2, title: 'Security Engineering', description: 'Learn security architecture design', duration: '5 months' },
      { step: 3, title: 'Advanced Cloud Security', description: 'Implement advanced security solutions', duration: '5 months' }
    ]
  },
  {
    roleCategory: 'Cloud Security',
    roleName: 'Cloud IAM Specialist',
    description: 'Specializes in Identity and Access Management for cloud environments.',
    skills: ['IAM policies', 'Identity federation', 'SSO implementation', 'RBAC', 'Privilege management', 'Cloud IAM tools'],
    certifications: ['AWS IAM', 'Okta Certified Administrator', 'Azure AD', 'CISSP'],
    difficulty: 'Intermediate',
    timelineMonths: 10,
    learningPath: [
      { step: 1, title: 'IAM Fundamentals', description: 'Learn identity and access management basics', duration: '3 months' },
      { step: 2, title: 'Cloud IAM', description: 'Master cloud-specific IAM services', duration: '4 months' },
      { step: 3, title: 'Advanced IAM', description: 'Implement complex IAM solutions', duration: '3 months' }
    ]
  },
  {
    roleCategory: 'Cloud Security',
    roleName: 'DevSecOps Engineer',
    description: 'Integrates security practices into DevOps pipelines and automates security processes.',
    skills: ['CI/CD pipelines', 'Container security', 'Security automation', 'SAST/DAST tools', 'Kubernetes', 'Infrastructure as Code', 'Git workflows'],
    certifications: ['Certified Kubernetes Security Specialist', 'HashiCorp Vault certified', 'AWS DevOps', 'Docker Certified Associate'],
    difficulty: 'Advanced',
    timelineMonths: 16,
    learningPath: [
      { step: 1, title: 'DevOps Fundamentals', description: 'Learn DevOps practices and tools', duration: '4 months' },
      { step: 2, title: 'Security Integration', description: 'Integrate security into pipelines', duration: '6 months' },
      { step: 3, title: 'Advanced Automation', description: 'Build automated security solutions', duration: '6 months' }
    ]
  },
  {
    roleCategory: 'GRC',
    roleName: 'GRC Analyst',
    description: 'Manages governance, risk, and compliance programs to ensure organizational security standards.',
    skills: ['Compliance frameworks (ISO, NIST, SOC2)', 'Risk assessment', 'Policy development', 'Audit preparation', 'GRC tools', 'Documentation'],
    certifications: ['Fundamentals of GRC', 'CompTIA Security+', 'CRISC (Certified in Risk and Information Systems Control)', 'CISA'],
    difficulty: 'Fresher Friendly',
    timelineMonths: 6,
    learningPath: [
      { step: 1, title: 'GRC Fundamentals', description: 'Understand GRC principles and frameworks', duration: '2 months' },
      { step: 2, title: 'Compliance Standards', description: 'Learn major compliance frameworks', duration: '2 months' },
      { step: 3, title: 'GRC Tools', description: 'Master GRC management tools', duration: '2 months' }
    ]
  },
  {
    roleCategory: 'GRC',
    roleName: 'Risk Analyst',
    description: 'Identifies, assesses, and mitigates security risks to protect organizational assets.',
    skills: ['Risk assessment methodologies', 'Threat modeling', 'Risk quantification', 'Business impact analysis', 'Risk reporting', 'Control frameworks'],
    certifications: ['GIAC RISK', 'CompTIA Security+', 'CRISC', 'FAIR certification'],
    difficulty: 'Intermediate',
    timelineMonths: 10,
    learningPath: [
      { step: 1, title: 'Risk Management Basics', description: 'Learn risk management fundamentals', duration: '3 months' },
      { step: 2, title: 'Risk Assessment', description: 'Master risk assessment techniques', duration: '4 months' },
      { step: 3, title: 'Advanced Risk Management', description: 'Handle complex risk scenarios', duration: '3 months' }
    ]
  },
  {
    roleCategory: 'GRC',
    roleName: 'Compliance Analyst',
    description: 'Ensures organizational adherence to regulatory requirements and industry standards.',
    skills: ['Regulatory compliance', 'Audit management', 'Control testing', 'Compliance frameworks', 'Documentation', 'Gap analysis'],
    certifications: ['CCSK (Certificate of Cloud Security Knowledge)', 'ISO 27001 Lead Auditor', 'CISA', 'CRISC'],
    difficulty: 'Intermediate',
    timelineMonths: 10,
    learningPath: [
      { step: 1, title: 'Compliance Fundamentals', description: 'Understand compliance requirements', duration: '3 months' },
      { step: 2, title: 'Audit Processes', description: 'Learn audit methodologies', duration: '4 months' },
      { step: 3, title: 'Compliance Management', description: 'Manage compliance programs', duration: '3 months' }
    ]
  },
  {
    roleCategory: 'GRC',
    roleName: 'ISO 27001 Lead Auditor',
    description: 'Conducts audits of information security management systems based on ISO 27001 standards.',
    skills: ['ISO 27001 standard', 'Audit methodologies', 'ISMS implementation', 'Risk management', 'Documentation review', 'Audit reporting'],
    certifications: ['ISO 27001 Lead Auditor', 'GIAC Certified Auditor', 'CISA', 'CRISC'],
    difficulty: 'Advanced',
    timelineMonths: 14,
    learningPath: [
      { step: 1, title: 'ISO 27001 Foundation', description: 'Learn ISO 27001 standard in detail', duration: '4 months' },
      { step: 2, title: 'Audit Training', description: 'Master audit techniques and procedures', duration: '5 months' },
      { step: 3, title: 'Lead Auditor Practice', description: 'Conduct practice audits', duration: '5 months' }
    ]
  },
  {
    roleCategory: 'Digital Forensics & Incident Response',
    roleName: 'Incident Responder',
    description: 'Responds to security incidents quickly to contain and remediate threats.',
    skills: ['Incident response procedures', 'Threat containment', 'Evidence preservation', 'Forensic tools', 'Incident documentation', 'Communication skills'],
    certifications: ['GCIH', 'CEH', 'GIAC Certified Incident Handler', 'ECIH'],
    difficulty: 'Intermediate',
    timelineMonths: 12,
    learningPath: [
      { step: 1, title: 'IR Fundamentals', description: 'Learn incident response lifecycle', duration: '3 months' },
      { step: 2, title: 'Hands-on IR', description: 'Practice incident handling scenarios', duration: '5 months' },
      { step: 3, title: 'Advanced IR', description: 'Handle complex incident cases', duration: '4 months' }
    ]
  },
  {
    roleCategory: 'Digital Forensics & Incident Response',
    roleName: 'Forensics Analyst',
    description: 'Performs digital forensic investigations to uncover evidence of cyber crimes and security incidents.',
    skills: ['Digital forensics', 'Evidence collection', 'Forensic tools (EnCase, FTK)', 'File system analysis', 'Memory forensics', 'Report writing'],
    certifications: ['GCFE (GIAC Certified Forensic Examiner)', 'GIAC Certified Forensic Examiner', 'ECIH', 'EnCase Certified Examiner'],
    difficulty: 'Advanced',
    timelineMonths: 16,
    learningPath: [
      { step: 1, title: 'Forensics Fundamentals', description: 'Learn digital forensics basics', duration: '4 months' },
      { step: 2, title: 'Forensic Tools', description: 'Master forensic investigation tools', duration: '6 months' },
      { step: 3, title: 'Advanced Forensics', description: 'Handle complex forensic cases', duration: '6 months' }
    ]
  },
  {
    roleCategory: 'Digital Forensics & Incident Response',
    roleName: 'Malware Analyst',
    description: 'Analyzes malicious software to understand its behavior, capabilities, and impact.',
    skills: ['Reverse engineering', 'Malware analysis tools (IDA Pro, Ghidra)', 'Assembly language', 'Debugging', 'Behavioral analysis', 'Static/Dynamic analysis'],
    certifications: ['GIAC Reverse Engineering Malware (GREM)', 'ECIH', 'CEH', 'Practical Malware Analysis'],
    difficulty: 'Advanced',
    timelineMonths: 18,
    learningPath: [
      { step: 1, title: 'Programming Foundation', description: 'Master C/C++ and assembly', duration: '5 months' },
      { step: 2, title: 'Reverse Engineering', description: 'Learn reverse engineering techniques', duration: '6 months' },
      { step: 3, title: 'Malware Analysis', description: 'Analyze real-world malware samples', duration: '7 months' }
    ]
  },
  {
    roleCategory: 'Security Engineering',
    roleName: 'Security Engineer',
    description: 'Designs, implements, and maintains security systems and infrastructure.',
    skills: ['Security architecture', 'Firewall management', 'IDS/IPS', 'VPN technologies', 'Network security', 'Security hardening', 'Automation'],
    certifications: ['CISSP', 'GCIE (GIAC Certified Enterprise Defender)', 'CEH', 'CCNP Security'],
    difficulty: 'Intermediate',
    timelineMonths: 14,
    learningPath: [
      { step: 1, title: 'Networking Foundation', description: 'Master networking concepts', duration: '4 months' },
      { step: 2, title: 'Security Technologies', description: 'Learn security systems and tools', duration: '5 months' },
      { step: 3, title: 'Security Architecture', description: 'Design security solutions', duration: '5 months' }
    ]
  },
  {
    roleCategory: 'Security Engineering',
    roleName: 'Platform Security Engineer',
    description: 'Secures specific platforms and technologies within an organization\'s infrastructure.',
    skills: ['Platform-specific security', 'Cloud security', 'Container security', 'API security', 'Security automation', 'Configuration management'],
    certifications: ['CCSK', 'AWS Security Professional', 'CCNA Security', 'Kubernetes Security'],
    difficulty: 'Intermediate',
    timelineMonths: 12,
    learningPath: [
      { step: 1, title: 'Platform Fundamentals', description: 'Learn platform technologies', duration: '4 months' },
      { step: 2, title: 'Platform Security', description: 'Implement platform-specific security', duration: '5 months' },
      { step: 3, title: 'Advanced Security', description: 'Master advanced security controls', duration: '3 months' }
    ]
  },
  {
    roleCategory: 'Security Engineering',
    roleName: 'Infrastructure Security Engineer',
    description: 'Secures organizational infrastructure including networks, servers, and endpoints.',
    skills: ['Network security', 'Endpoint security', 'Access control', 'Security monitoring', 'Patch management', 'Infrastructure hardening'],
    certifications: ['CEH', 'CCNA Security', 'CompTIA Security+', 'CISSP'],
    difficulty: 'Intermediate',
    timelineMonths: 12,
    learningPath: [
      { step: 1, title: 'Infrastructure Basics', description: 'Understand infrastructure components', duration: '3 months' },
      { step: 2, title: 'Security Implementation', description: 'Deploy security controls', duration: '5 months' },
      { step: 3, title: 'Infrastructure Hardening', description: 'Harden infrastructure systems', duration: '4 months' }
    ]
  },
  {
    roleCategory: 'Identity & Access Management',
    roleName: 'Identity & Access Management Specialist',
    description: 'Manages identity and access control systems to ensure proper authentication and authorization.',
    skills: ['IAM platforms', 'SSO/SAML', 'MFA implementation', 'Directory services (AD, LDAP)', 'Access governance', 'Privileged access management'],
    certifications: ['Okta Certified Administrator', 'Ping Identity certified', 'Microsoft Identity and Access Administrator', 'CISSP'],
    difficulty: 'Intermediate',
    timelineMonths: 10,
    learningPath: [
      { step: 1, title: 'IAM Concepts', description: 'Learn IAM fundamentals', duration: '3 months' },
      { step: 2, title: 'IAM Platforms', description: 'Master IAM tools and platforms', duration: '4 months' },
      { step: 3, title: 'Advanced IAM', description: 'Implement complex IAM solutions', duration: '3 months' }
    ]
  },
  {
    roleCategory: 'Identity & Access Management',
    roleName: 'IAM Engineer',
    description: 'Designs and implements enterprise-wide identity and access management solutions.',
    skills: ['IAM architecture', 'Identity lifecycle management', 'Federation', 'API security', 'Zero trust', 'PAM solutions'],
    certifications: ['CISSP', 'GIAC Certified Enterprise Defender', 'Okta Professional', 'CyberArk Certified'],
    difficulty: 'Advanced',
    timelineMonths: 14,
    learningPath: [
      { step: 1, title: 'IAM Foundation', description: 'Build strong IAM knowledge', duration: '4 months' },
      { step: 2, title: 'Architecture Design', description: 'Design IAM architectures', duration: '5 months' },
      { step: 3, title: 'Enterprise IAM', description: 'Implement enterprise solutions', duration: '5 months' }
    ]
  },
  {
    roleCategory: 'Identity & Access Management',
    roleName: 'Identity Security Analyst',
    description: 'Monitors and analyzes identity-related security risks and access patterns.',
    skills: ['Access reviews', 'Identity analytics', 'Anomaly detection', 'Access certifications', 'Compliance monitoring', 'IAM tools'],
    certifications: ['CompTIA Security+', 'Okta fundamentals', 'Microsoft Identity certification', 'CISA'],
    difficulty: 'Fresher Friendly',
    timelineMonths: 8,
    learningPath: [
      { step: 1, title: 'Identity Security Basics', description: 'Learn identity security concepts', duration: '3 months' },
      { step: 2, title: 'Access Analysis', description: 'Perform access reviews and analysis', duration: '3 months' },
      { step: 3, title: 'IAM Tools', description: 'Master IAM monitoring tools', duration: '2 months' }
    ]
  },
  {
    roleCategory: 'Security Awareness & Training',
    roleName: 'Security Awareness Analyst',
    description: 'Develops and delivers security awareness programs to educate employees about security best practices.',
    skills: ['Training development', 'Communication skills', 'Phishing simulation', 'Content creation', 'Metrics tracking', 'Presentation skills'],
    certifications: ['Certified Awareness and Training Professional', 'CompTIA Security+', 'CISSP', 'Security Awareness training certifications'],
    difficulty: 'Fresher Friendly',
    timelineMonths: 6,
    learningPath: [
      { step: 1, title: 'Security Fundamentals', description: 'Build security knowledge base', duration: '2 months' },
      { step: 2, title: 'Training Development', description: 'Learn to create training content', duration: '2 months' },
      { step: 3, title: 'Program Management', description: 'Manage awareness programs', duration: '2 months' }
    ]
  },
  {
    roleCategory: 'Security Awareness & Training',
    roleName: 'Security Trainer',
    description: 'Delivers technical security training to various audiences including employees and security professionals.',
    skills: ['Technical training', 'Curriculum development', 'Public speaking', 'Technical knowledge', 'Assessment creation', 'Learning management systems'],
    certifications: ['SANS Instructor', 'CompTIA CTT+', 'Technical training certifications', 'Subject matter certifications (CEH, CISSP, etc.)'],
    difficulty: 'Fresher Friendly',
    timelineMonths: 8,
    learningPath: [
      { step: 1, title: 'Technical Expertise', description: 'Build deep technical knowledge', duration: '4 months' },
      { step: 2, title: 'Training Skills', description: 'Develop training and presentation skills', duration: '2 months' },
      { step: 3, title: 'Curriculum Design', description: 'Create effective training programs', duration: '2 months' }
    ]
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    await Event.deleteMany({});
    console.log('Events collection cleared');

    await Roadmap.deleteMany({});
    console.log('Roadmaps collection cleared');

    await Event.insertMany(eventsData);
    console.log('Events seeded successfully');

    await Roadmap.insertMany(roadmapsData);
    console.log('Roadmaps seeded successfully');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
