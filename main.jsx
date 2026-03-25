import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  GraduationCap, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  BookOpen, 
  FileCheck,
  Globe2,
  Filter,
  ExternalLink,
  Search,
  Database
} from 'lucide-react';

// --- DATA ---
const universities = [
  {
    id: 1,
    name: "Saarland University",
    country: "Germany",
    type: "Public (No Tuition)",
    program: "M.Sc. Data Science and Artificial Intelligence",
    deadline: "May 15, 2027 (Projected)",
    earlyDeadline: "Nov 15, 2026",
    matchReason: "Holistic Admission. Highly values your GenAI publications over strict GPA.",
    requirements: ["APS Certificate", "IELTS (Min 7.0)", "Strong SOP"],
    link: "https://saarland-informatics-campus.de/en/studium-studies/master-dsa/",
    status: "Planning"
  },
  {
    id: 2,
    name: "University of Freiburg",
    country: "Germany",
    type: "Public (No Tuition)",
    program: "M.Sc. Computer Science (AI Specialization)",
    deadline: "May 31, 2027 (Projected)",
    earlyDeadline: "None",
    matchReason: "Holistic Review. Excellent research facilities. Looks at practical Azure/ML experience.",
    requirements: ["APS Certificate", "IELTS (Min 7.0)", "B.Tech ECTS Mapping"],
    link: "https://www.tf.uni-freiburg.de/en/study-programs/computer-science/m-sc-computer-science",
    status: "Planning"
  },
  {
    id: 3,
    name: "Asian Institute of Technology (AIT)",
    country: "Thailand",
    type: "International (Scholarships Available)",
    program: "M.Sc. Computer Science",
    deadline: "June 30, 2027 (Projected)",
    earlyDeadline: "Feb 16, 2027 (For Scholarships)",
    matchReason: "Highly practical. Your medical/financial ML research makes you a prime candidate for the AIT Fellowship.",
    requirements: ["IELTS/AIT-EET", "Research Proposal", "SOP"],
    link: "https://ait.ac.th/program/computer-science-and-communication-technology-csct/",
    status: "Planning"
  },
  {
    id: 4,
    name: "TU Darmstadt",
    country: "Germany",
    type: "Public (No Tuition)",
    program: "M.Sc. Artificial Intelligence and Machine Learning",
    deadline: "July 15, 2027 (Projected)",
    earlyDeadline: "None",
    matchReason: "Aptitude Test Fallback. If GPA is borderline, they may invite you for a technical entrance exam.",
    requirements: ["APS Certificate", "IELTS", "Entrance Exam (Possible)"],
    link: "https://www.tu-darmstadt.de/studieren/studieninteressierte/studienangebot_studiengaenge/studiengang_334592.en.jsp",
    status: "Planning"
  },
  {
    id: 5,
    name: "Chulalongkorn University",
    country: "Thailand",
    type: "Public (ASEAN Scholarships)",
    program: "M.Sc. Computer Science (Intelligent Systems)",
    deadline: "April 30, 2027 (Projected)",
    earlyDeadline: "None",
    matchReason: "Top Thai Uni. Need to cold-email professors directly with your Springer/Taylor & Francis papers to secure a grant.",
    requirements: ["IELTS", "Professor Acceptance", "SOP"],
    link: "https://www.cp.eng.chula.ac.th/en/prospective/graduate/master-computerscience/",
    status: "Planning"
  },
  {
    id: 6,
    name: "TU Dresden",
    country: "Germany",
    type: "Public (No Tuition)",
    program: "M.Sc. Computational Modeling and Simulation",
    deadline: "May 31, 2027 (Projected)",
    earlyDeadline: "None",
    matchReason: "Uses an online aptitude test to evaluate candidates, ignoring strict GPA cutoffs if you perform well.",
    requirements: ["APS Certificate", "IELTS", "Online Aptitude Test"],
    link: "https://tu-dresden.de/ing/informatik/studium/studienangebot/master-studiengaenge/computational-modeling-and-simulation",
    status: "Planning"
  },
  {
    id: 7,
    name: "Thammasat University (SIIT)",
    country: "Thailand",
    type: "Fully Funded (EFS Scholarship)",
    program: "M.Sc. Computer Engineering/Science",
    deadline: "March 31, 2027 (Projected)",
    earlyDeadline: "None",
    matchReason: "Offers the Excellent Foreign Students (EFS) scholarship. Highly research-driven.",
    requirements: ["Minimum 2.75 GPA Equivalent", "2 Recommendation Letters", "SOP"],
    link: "https://admissions.siit.tu.ac.th/graduate/",
    status: "Planning"
  },
  {
    id: 8,
    name: "FAU Erlangen-Nürnberg",
    country: "Germany",
    type: "Public (No Tuition)",
    program: "M.Sc. Artificial Intelligence",
    deadline: "July 15, 2027 (Projected)",
    earlyDeadline: "None",
    matchReason: "Massive hub for Medical AI. Your Taylor & Francis paper is a massive advantage here.",
    requirements: ["APS Certificate", "IELTS", "Highly Specific Motivation Letter"],
    link: "https://www.fau.eu/degree-program/artificial-intelligence-ai-m-sc",
    status: "Planning"
  },
  {
    id: 9,
    name: "University of Koblenz",
    country: "Germany",
    type: "Public (No Tuition)",
    program: "M.Sc. Web and Data Science",
    deadline: "May 15, 2027 (Projected)",
    earlyDeadline: "None",
    matchReason: "Uniquely combines Web Dev (React/Node) with ML. Matches your dual skill set perfectly.",
    requirements: ["APS Certificate", "IELTS (Min 6.5)", "B.Tech ECTS Mapping"],
    link: "https://www.uni-koblenz.de/en/degree-programs/web-and-data-science-msc",
    status: "Planning"
  },
  {
    id: 10,
    name: "Mahidol University",
    country: "Thailand",
    type: "Public (International Program)",
    program: "M.Sc. Computer Science",
    deadline: "March 31, 2027 (Projected)",
    earlyDeadline: "None",
    matchReason: "Top medical university. Your focus on medical deep learning will be highly valued.",
    requirements: ["IELTS (Min 6.0)", "SOP", "Interview Exam"],
    link: "https://www.ict.mahidol.ac.th/academic-programs/master-degree-program/",
    status: "Planning"
  },
  {
    id: 11,
    name: "RWTH Aachen University",
    country: "Germany",
    type: "Public (No Tuition)",
    program: "M.Sc. Data Science",
    deadline: "March 1, 2027 (Projected)",
    earlyDeadline: "None",
    matchReason: "Elite TU9 university. High emphasis on ML and Data Science, matching your Azure certifications.",
    requirements: ["APS Certificate", "IELTS", "GRE (Recommended)"],
    link: "https://www.rwth-aachen.de/cms/root/studium/Vor-dem-Studium/Studiengaenge/Liste-Aktuelle-Studiengaenge/Studiengangbeschreibung/~bnzow/Data-Science-M-Sc-/?lidx=1",
    status: "Planning"
  },
  {
    id: 12,
    name: "Kasetsart University",
    country: "Thailand",
    type: "Public",
    program: "M.S. Computer Science",
    deadline: "May 2027 (Projected)",
    earlyDeadline: "None",
    matchReason: "Excellent research labs for NLP, directly aligning with your Generative AI research.",
    requirements: ["IELTS/TOEFL", "Research Proposal", "Interview"],
    link: "https://www.ku.ac.th/en",
    status: "Planning"
  }
];

const timelineSteps = [
  {
    month: "March - May 2026 (6th Semester)",
    title: "Shortlisting & ECTS Mapping",
    description: "Map your Amrita B.Tech subjects to German university requirements. Start preparing for IELTS.",
    icon: <BookOpen className="w-5 h-5 text-blue-500" />,
    status: "current"
  },
  {
    month: "July - Sept 2026 (Start of 7th Sem)",
    title: "Take IELTS & Draft SOP",
    description: "Write your Statement of Purpose focusing heavily on your GenAI papers. Take your English proficiency test.",
    icon: <FileCheck className="w-5 h-5 text-amber-500" />,
    status: "upcoming"
  },
  {
    month: "Oct - Nov 2026",
    title: "Apply for APS Certificate (Germany)",
    description: "Mandatory for Germany. Apply early as it takes 2-3 months to process. Submit up to 6th-semester transcripts.",
    icon: <CheckCircle2 className="w-5 h-5 text-amber-500" />,
    status: "upcoming"
  },
  {
    month: "Dec 2026 - Jan 2027",
    title: "Cold Emailing (Thailand) & Letters of Recommendation",
    description: "Email professors at AIT and Chula with your research portfolio. Get 2 strong LoRs from your Amrita professors.",
    icon: <Globe2 className="w-5 h-5 text-amber-500" />,
    status: "upcoming"
  },
  {
    month: "Feb - May 2027 (8th Semester)",
    title: "Submit Applications",
    description: "Submit applications to Uni-Assist (Germany) and university portals. Meet early scholarship deadlines (e.g., AIT DAAD in Feb).",
    icon: <Calendar className="w-5 h-5 text-amber-500" />,
    status: "upcoming"
  },
  {
    month: "July - August 2027",
    title: "Visas, Graduation & Move",
    description: "Receive admission offers, open Blocked Account (for Germany), apply for Student Visa, and prepare to travel!",
    icon: <GraduationCap className="w-5 h-5 text-amber-500" />,
    status: "upcoming"
  }
];

// --- COMPONENTS ---
export default function App() {
  const [activeTab, setActiveTab] = useState('universities');
  const [countryFilter, setCountryFilter] = useState('All');

  const filteredUnis = universities.filter(uni => 
    countryFilter === 'All' ? true : uni.country === countryFilter
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:justify-between md:items-start gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              MTech / MS Application Tracker
            </h1>
            <p className="text-slate-600 text-lg">
              Customized for Winter 2027 Intake | Research-Focused Profile (GenAI)
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('databases')}
            className="flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all shadow-sm bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-md"
          >
            <Database className="w-4 h-4 mr-2" />
            Live Search Portals
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 border-b border-slate-200 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('universities')}
            className={`px-4 py-3 font-medium text-sm flex items-center whitespace-nowrap transition-colors ${
              activeTab === 'universities' 
                ? 'border-b-2 border-blue-600 text-blue-600' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <GraduationCap className="w-4 h-4 mr-2" />
            My Shortlist (12)
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={`px-4 py-3 font-medium text-sm flex items-center whitespace-nowrap transition-colors ${
              activeTab === 'timeline' 
                ? 'border-b-2 border-blue-600 text-blue-600' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Clock className="w-4 h-4 mr-2" />
            Action Timeline
          </button>
          <button
            onClick={() => setActiveTab('databases')}
            className={`px-4 py-3 font-medium text-sm flex items-center whitespace-nowrap transition-colors ${
              activeTab === 'databases' 
                ? 'border-b-2 border-indigo-600 text-indigo-600' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Search className="w-4 h-4 mr-2" />
            Official Databases
          </button>
        </div>

        {/* Content: Universities */}
        {activeTab === 'universities' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Filter */}
            <div className="flex items-center space-x-3 mb-6 bg-white p-3 rounded-lg shadow-sm border border-slate-100 inline-flex overflow-x-auto w-full md:w-auto">
              <Filter className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="text-sm font-medium text-slate-600 whitespace-nowrap">Filter:</span>
              {['All', 'Germany', 'Thailand'].map(country => (
                <button
                  key={country}
                  onClick={() => setCountryFilter(country)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    countryFilter === country
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {country}
                </button>
              ))}
            </div>

            {/* University Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredUnis.map((uni) => (
                <div key={uni.id} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 leading-tight">{uni.name}</h3>
                      <p className="text-sm text-blue-600 font-medium mt-1">{uni.program}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-bold shrink-0 ml-2 ${
                      uni.country === 'Germany' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {uni.country}
                    </span>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-start text-sm">
                      <MapPin className="w-4 h-4 text-slate-400 mr-2 mt-0.5 shrink-0" />
                      <span className="text-slate-600">{uni.type}</span>
                    </div>
                    <div className="flex items-start text-sm">
                      <Calendar className="w-4 h-4 text-red-400 mr-2 mt-0.5 shrink-0" />
                      <div>
                        <span className="font-semibold text-slate-700">Deadline: </span>
                        <span className="text-slate-600">{uni.deadline}</span>
                        {uni.earlyDeadline !== "None" && (
                          <p className="text-xs text-slate-500 mt-0.5">Early: {uni.earlyDeadline}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-3 mb-4">
                    <p className="text-xs text-blue-800 flex items-start">
                      <AlertCircle className="w-4 h-4 mr-1.5 shrink-0 mt-0.5" />
                      <span><strong>Why it fits:</strong> {uni.matchReason}</span>
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Requirements</h4>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {uni.requirements.map((req, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs">
                          {req}
                        </span>
                      ))}
                    </div>
                    
                    <a 
                      href={uni.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium py-2 px-4 rounded transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Official Program Page
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Content: Timeline */}
        {activeTab === 'timeline' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="max-w-3xl mx-auto">
              <div className="relative border-l-2 border-slate-100 ml-3 md:ml-6 space-y-8">
                {timelineSteps.map((step, index) => (
                  <div key={index} className="relative pl-8 md:pl-10">
                    <div className={`absolute -left-[17px] top-1 rounded-full p-1 ${
                      step.status === 'current' ? 'bg-blue-100 ring-4 ring-white' : 'bg-slate-50 ring-4 ring-white'
                    }`}>
                      {step.icon}
                    </div>
                    <div>
                      <span className={`text-xs font-bold uppercase tracking-wider ${
                        step.status === 'current' ? 'text-blue-600' : 'text-amber-600'
                      }`}>
                        {step.month}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2">{step.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Content: Live Databases */}
        {activeTab === 'databases' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6">
              <h2 className="text-xl font-bold text-indigo-900 mb-2">How to find real-time updates</h2>
              <p className="text-indigo-800 text-sm mb-0">
                Because university data changes constantly, you should rely on the official government databases below. I recommend bookmarking these links immediately.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* DAAD */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <div className="flex items-center mb-4">
                  <Database className="w-6 h-6 text-amber-500 mr-3" />
                  <h3 className="text-lg font-bold text-slate-900">DAAD Database (Germany)</h3>
                </div>
                <p className="text-sm text-slate-600 mb-4">
                  The official German Academic Exchange Service. This is the <strong>absolute source of truth</strong> for all German public universities, tuition fees, and deadlines.
                </p>
                <div className="bg-slate-50 p-3 rounded-lg text-sm text-slate-700 mb-5">
                  <strong>Search Strategy:</strong> Filter by "Master's degree", "English", and subject "Computer Science".
                </div>
                <a 
                  href="https://www2.daad.de/deutschland/studienangebote/studiengang/en/?a=result&q=&degree=37&courselanguage=2&locations=&admissionsemester=&sort=name&page=1" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium py-2 px-4 rounded transition-colors"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open DAAD Search
                </a>
              </div>

              {/* Uni-Assist */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <div className="flex items-center mb-4">
                  <CheckCircle2 className="w-6 h-6 text-blue-500 mr-3" />
                  <h3 className="text-lg font-bold text-slate-900">Uni-Assist (Germany)</h3>
                </div>
                <p className="text-sm text-slate-600 mb-4">
                  The central application portal for international students in Germany. You will use this portal to actually submit your transcripts and applications in early 2027.
                </p>
                <a 
                  href="https://www.uni-assist.de/en/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded transition-colors mt-auto"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open Uni-Assist
                </a>
              </div>

              {/* Study in Thailand */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 md:col-span-2">
                <div className="flex items-center mb-4">
                  <Globe2 className="w-6 h-6 text-emerald-500 mr-3" />
                  <h3 className="text-lg font-bold text-slate-900">Study in Thailand (Official)</h3>
                </div>
                <p className="text-sm text-slate-600 mb-4">
                  The official portal supported by the Thai Ministry of Higher Education. While Thai universities prefer direct applications through their own websites (like AIT or Chula), this portal aggregates overall scholarship news and new program announcements.
                </p>
                <a 
                  href="https://studyinthailand.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full md:w-auto bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2 px-6 rounded transition-colors"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open Study in Thailand
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
