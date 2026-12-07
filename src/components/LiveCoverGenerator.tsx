import { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/audio';
import { Printer, Sparkles, FileText, GraduationCap } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem } from './ScrollReveal';
import SpotlightCard from './SpotlightCard';
import { useLanguage } from '../context/LanguageContext';

export default function LiveCoverGenerator() {
  const { t } = useLanguage();
  const [university, setUniversity] = useState('METROPOLITAN UNIVERSITY');
  const [department, setDepartment] = useState(
    'Department of Computer Science & Engineering'
  );
  const [courseTitle, setCourseTitle] = useState('Data Structures & Algorithms');
  const [courseCode, setCourseCode] = useState('CSE-2201');
  const [assignmentTitle, setAssignmentTitle] = useState(
    'Analysis & Benchmark of Balanced Search Trees'
  );
  const [studentName, setStudentName] = useState('Mahdi Islam Chowdhury');
  const [studentId, setStudentId] = useState('241-115-089');
  const [teacherName, setTeacherName] = useState('Dr. K. Rahman');
  const [teacherDesignation, setTeacherDesignation] = useState(
    'Associate Professor, Dept of CSE'
  );
  const [submissionDate, setSubmissionDate] = useState('November 06, 2026');

  const previewRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    sound.playSuccess();
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#F5C451', '#34D399', '#38BDF8', '#FB7185', '#F7F4EC'],
      });
    } catch {
      // Ignore
    }

    if (!previewRef.current) return;
    const printContent = previewRef.current.innerHTML;
    const printFrame = document.createElement('iframe');
    printFrame.style.position = 'fixed';
    printFrame.style.right = '0';
    printFrame.style.bottom = '0';
    printFrame.style.width = '0';
    printFrame.style.height = '0';
    printFrame.style.border = '0';
    document.body.appendChild(printFrame);

    const frameDoc = printFrame.contentWindow?.document;
    if (!frameDoc) {
      document.body.removeChild(printFrame);
      return;
    }

    frameDoc.open();
    frameDoc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${assignmentTitle} - Cover Page</title>
          <style>
            @page { size: A4; margin: 15mm; }
            body { font-family: 'Times New Roman', serif; margin: 0; padding: 20px; color: #000; }
            .border-box { border: 2px solid #000; padding: 30px; min-height: 95vh; display: flex; flex-direction: column; justify-content: space-between; }
            h1 { text-align: center; font-size: 24pt; margin: 0 0 10px 0; text-transform: uppercase; }
            h2 { text-align: center; font-size: 14pt; margin: 0 0 30px 0; }
            h3 { text-align: center; font-size: 18pt; margin: 40px 0 20px 0; border-top: 1px solid #000; border-bottom: 1px solid #000; padding: 15px 0; }
            .grid { display: flex; justify-content: space-between; margin-top: 40px; font-size: 12pt; }
            .col { width: 45%; }
            .footer { text-align: center; margin-top: 30px; font-size: 11pt; border-top: 1px solid #ccc; padding-top: 10px; }
          </style>
        </head>
        <body>
          ${printContent}
        </body>
      </html>
    `);
    frameDoc.close();

    setTimeout(() => {
      printFrame.contentWindow?.focus();
      printFrame.contentWindow?.print();
      setTimeout(() => {
        if (document.body.contains(printFrame)) {
          document.body.removeChild(printFrame);
        }
      }, 1000);
    }, 150);
  };

  const handlePreset = (type: 'cse' | 'se' | 'math') => {
    sound.playClick();
    if (type === 'cse') {
      setCourseTitle('Data Structures & Algorithms');
      setCourseCode('CSE-2201');
      setAssignmentTitle(
        'Red-Black Tree Balancing & Asymptotic Invariant Proofs'
      );
    } else if (type === 'se') {
      setCourseTitle('Software Engineering & Architecture');
      setCourseCode('CSE-3204');
      setAssignmentTitle('Design Patterns & Microservice Fault Tolerance');
    } else {
      setCourseTitle('Machine Learning & Neural Systems');
      setCourseCode('CSE-4109');
      setAssignmentTitle('Supervised Classification & Latent Feature Embedding');
    }
  };

  return (
    <section
      id="playground"
      className="snap-section py-24 px-6 md:px-12 lg:px-20 bg-[#0A1020] border-t border-[rgba(218,228,245,0.1)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Staggered Section Header */}
        <ScrollReveal staggerChildren={0.09} className="max-w-4xl mb-12">
          <ScrollRevealItem>
            <div className="flex items-center gap-2 text-xs font-mono text-[#38BDF8] tracking-widest uppercase mb-3 font-semibold">
              <GraduationCap size={15} />
              <span>{t.studio.kickerOne}</span>
              <span aria-hidden="true" className="text-[#71809A]">·</span>
              <span className="text-[#34D399]">{t.studio.kickerTwo}</span>
            </div>
          </ScrollRevealItem>
          <ScrollRevealItem>
            <h2
              data-glow="heading"
              className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-gradient-ivory mb-4"
            >
              {t.studio.headingPrefix}
              <span className="text-gradient-jade">{t.studio.headingAccent}</span>
            </h2>
          </ScrollRevealItem>
          <ScrollRevealItem>
            <p
              data-glow="body"
              data-glow-delay="0.08s"
              className="text-[#A7B4C9] text-base leading-relaxed"
            >
              {t.studio.lead}
            </p>
          </ScrollRevealItem>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Control Panel: 5 Cols with ScrollReveal */}
          <ScrollReveal direction="up" delay={0.1} className="lg:col-span-5">
            <SpotlightCard
              spotlightColor="rgba(56, 189, 248, 0.16)"
              className="rounded-2xl bg-[#0F1629] border border-[rgba(218,228,245,0.14)] p-6 space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[rgba(218,228,245,0.1)]">
                <span className="text-xs font-mono uppercase tracking-wider text-[#F7F4EC] font-semibold flex items-center gap-2">
                  <FileText size={14} className="text-[#F5C451]" />
                  <span>{t.studio.panelTitle}</span>
                </span>

                {/* Presets */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handlePreset('cse')}
                    onMouseEnter={() => sound.playHoverClick()}
                    className="text-[10px] font-mono px-2 py-1 rounded bg-[rgba(218,228,245,0.06)] hover:bg-[#F5C451] hover:text-[#060913] text-[#A7B4C9] transition-all"
                    title="CSE Preset"
                  >
                    DSA
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePreset('se')}
                    onMouseEnter={() => sound.playHoverClick()}
                    className="text-[10px] font-mono px-2 py-1 rounded bg-[rgba(218,228,245,0.06)] hover:bg-[#34D399] hover:text-[#060913] text-[#A7B4C9] transition-all"
                    title="Software Eng Preset"
                  >
                    SWE
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePreset('math')}
                    onMouseEnter={() => sound.playHoverClick()}
                    className="text-[10px] font-mono px-2 py-1 rounded bg-[rgba(218,228,245,0.06)] hover:bg-[#38BDF8] hover:text-[#060913] text-[#A7B4C9] transition-all"
                    title="ML Preset"
                  >
                    ML
                  </button>
                </div>
              </div>

              <div className="space-y-4 text-xs font-mono">
                <div>
                  <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                    {t.studio.universityLabel}
                  </label>
                  <input
                    type="text"
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3 py-2 text-[#F7F4EC] outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                    {t.studio.departmentLabel}
                  </label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3 py-2 text-[#F7F4EC] outline-none font-sans"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                      {t.studio.courseCodeLabel}
                    </label>
                    <input
                      type="text"
                      value={courseCode}
                      onChange={(e) => setCourseCode(e.target.value)}
                      className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3 py-2 text-[#F7F4EC] outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                      {t.studio.dateLabel}
                    </label>
                    <input
                      type="text"
                      value={submissionDate}
                      onChange={(e) => setSubmissionDate(e.target.value)}
                      className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3 py-2 text-[#F7F4EC] outline-none font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                    {t.studio.courseTitleLabel}
                  </label>
                  <input
                    type="text"
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                    className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3 py-2 text-[#F7F4EC] outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                    {t.studio.previewBanner}
                  </label>
                  <textarea
                    rows={2}
                    value={assignmentTitle}
                    onChange={(e) => setAssignmentTitle(e.target.value)}
                    className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3 py-2 text-[#F7F4EC] outline-none font-sans resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                      {t.studio.studentNameLabel}
                    </label>
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3 py-2 text-[#F7F4EC] outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                      {t.studio.studentIdLabel}
                    </label>
                    <input
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3 py-2 text-[#F7F4EC] outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                      {t.studio.instructorLabel}
                    </label>
                    <input
                      type="text"
                      value={teacherName}
                      onChange={(e) => setTeacherName(e.target.value)}
                      className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3 py-2 text-[#F7F4EC] outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                      {t.studio.departmentLabel}
                    </label>
                    <input
                      type="text"
                      value={teacherDesignation}
                      onChange={(e) => setTeacherDesignation(e.target.value)}
                      className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3 py-2 text-[#F7F4EC] outline-none font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Action Row */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrint}
                  onMouseEnter={() => sound.playHoverClick()}
                  className="flex-1 py-3 bg-gradient-to-r from-[#F5C451] to-[#FFD97D] hover:from-[#FFD97D] hover:to-[#34D399] text-[#060913] text-xs font-mono font-bold uppercase rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(245,196,81,0.3)]"
                >
                  <Printer size={15} />
                  <span>{t.studio.exportBtn}</span>
                </button>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Right Live Preview: 7 Cols with ScrollReveal */}
          <ScrollReveal direction="up" delay={0.2} className="lg:col-span-7 flex flex-col items-center">
            {/* Paper Frame Simulation */}
            <div className="w-full max-w-[540px] bg-white text-[#111] rounded-lg shadow-[0_24px_65px_rgba(0,0,0,0.88)] p-8 sm:p-12 aspect-[1/1.414] flex flex-col justify-between border border-[#ccc] select-none">
              <div
                ref={previewRef}
                className="h-full flex flex-col justify-between border-4 border-double border-black p-6 sm:p-8"
              >
                {/* Header Box */}
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-full border-2 border-black flex items-center justify-center font-bold text-xs tracking-tighter">
                    MU
                  </div>
                  <h1 className="font-serif text-xl sm:text-2xl font-black tracking-wide uppercase text-black">
                    {university || 'METROPOLITAN UNIVERSITY'}
                  </h1>
                  <h2 className="font-serif text-xs sm:text-sm text-gray-800 tracking-wider">
                    {department || 'Department of Computer Science & Engineering'}
                  </h2>
                </div>

                {/* Assignment Title Area */}
                <div className="text-center py-6 my-auto border-t-2 border-b-2 border-black/80 space-y-2">
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-gray-600 block">
                    ASSIGNMENT &middot; {courseCode}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-black leading-tight">
                    {assignmentTitle}
                  </h3>
                  <p className="text-xs sm:text-sm font-serif italic text-gray-700">
                    Course: {courseTitle}
                  </p>
                </div>

                {/* Submission Information Grid */}
                <div className="grid grid-cols-2 gap-6 text-xs sm:text-sm font-serif pt-4">
                  {/* Submitted By */}
                  <div className="border-r border-black/30 pr-3">
                    <span className="font-bold uppercase tracking-wider text-[10px] font-mono text-gray-600 block mb-1">
                      {t.studio.submittedBy}:
                    </span>
                    <p className="font-bold text-black">{studentName}</p>
                    <p className="text-gray-700 font-mono text-xs">ID: {studentId}</p>
                    <p className="text-gray-600 text-xs">Batch: 59th CSE</p>
                  </div>

                  {/* Submitted To */}
                  <div className="pl-3">
                    <span className="font-bold uppercase tracking-wider text-[10px] font-mono text-gray-600 block mb-1">
                      {t.studio.submittedTo}:
                    </span>
                    <p className="font-bold text-black">{teacherName}</p>
                    <p className="text-gray-700 text-xs">{teacherDesignation}</p>
                    <p className="text-gray-600 text-xs">Metropolitan University</p>
                  </div>
                </div>

                {/* Footer Date Stamp */}
                <div className="text-center pt-4 border-t border-black/20 text-[11px] font-mono text-gray-700">
                  {t.studio.submissionDate}: {submissionDate}
                </div>
              </div>
            </div>

            <div className="mt-4 text-xs font-mono text-[#A7B4C9] flex items-center gap-2">
              <Sparkles size={13} className="text-[#F5C451]" />
              <span>Interactive reactive render &middot; Zero server roundtrips</span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
