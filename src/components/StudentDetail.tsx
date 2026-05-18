import React, { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query, where, doc, getDocs } from 'firebase/firestore';
import { Student, AcademicRecord, PerformanceInsights } from '../types';
import { AcademicRecordForm } from './AcademicRecordForm';
import { ArrowLeft, Plus, GraduationCap, Mail, Calendar, User, ChevronRight, BarChart3, Settings } from 'lucide-react';
import { format } from 'date-fns';

interface StudentDetailProps {
  student: Student;
  onBack: () => void;
}

export function StudentDetail({ student, onBack }: StudentDetailProps) {
  const [records, setRecords] = useState<AcademicRecord[]>([]);
  const [showAddRecord, setShowAddRecord] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [insights, setInsights] = useState<PerformanceInsights | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'students', student.id, 'academicRecords'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setRecords(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AcademicRecord)));
    });
    return () => unsubscribe();
  }, [student.id]);

  const analyzePerformance = async () => {
    if (records.length === 0) return;
    setAnalyzing(true);
    try {
      const response = await fetch('/api/analyze-performance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student, records }),
      });
      const data = await response.json();
      setInsights(data);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setAnalyzing(false);
    }
  };

  const currentGPA = records.length > 0 
    ? (records.reduce((acc, curr) => acc + curr.grade, 0) / records.length).toFixed(2)
    : 'N/A';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors group">
          <ArrowLeft className="mr-2 h-4 w-4 transform group-hover:-translate-x-1 transition-transform" /> Directory Overview
        </button>
        <div className="flex gap-2">
           <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
             <Settings size={18} />
           </button>
        </div>
      </div>

      <main className="flex flex-col gap-8">
        {/* Profile Header Card */}
        <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-8 relative overflow-hidden">
          <div className="w-32 h-32 rounded-[2rem] bg-slate-100 flex-shrink-0 flex items-center justify-center relative border border-slate-200">
             <span className="text-4xl text-slate-400 font-bold italic tracking-tighter">
               {student.firstName[0]}.{student.lastName[0]}.
             </span>
             <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1.5 rounded-full border-4 border-white shadow-sm">
               <GraduationCap size={14} />
             </div>
          </div>
          
          <div className="flex-grow w-full">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{student.firstName} {student.lastName}</h1>
                <p className="text-slate-500 font-medium">Academic Profile <span className="mx-2 text-slate-300">•</span> Grade {student.gradeLevel}</p>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl px-6 py-3 flex gap-4">
                <div className="text-center">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
                   <p className={`text-sm font-bold uppercase ${student.status === 'active' ? 'text-emerald-600' : 'text-slate-400'}`}>{student.status}</p>
                </div>
                <div className="w-px h-10 bg-slate-200" />
                <div className="text-center">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Avg Score</p>
                   <p className="text-sm font-bold text-blue-600">{currentGPA}%</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100/50">
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1 tracking-widest">Contact</p>
                <p className="text-sm font-medium text-slate-700 truncate">{student.email}</p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100/50">
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1 tracking-widest">Registration ID</p>
                <p className="text-sm font-mono text-slate-700">{student.studentId}</p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100/50">
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1 tracking-widest">Enrollment Date</p>
                <p className="text-sm font-medium text-slate-700">
                  {student.enrolledAt ? format(student.enrolledAt.toDate(), 'MMM d, yyyy') : 'Pending'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
           {/* Records Section */}
           <section className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm flex flex-col min-h-[400px]">
             <div className="flex justify-between items-center mb-8">
               <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Academic Records</h3>
               <button 
                onClick={() => setShowAddRecord(true)}
                className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all"
               >
                 <Plus size={18} />
               </button>
             </div>
             
             <div className="space-y-4 flex-grow">
               {records.length === 0 ? (
                 <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                    <BarChart3 size={40} className="stroke-slate-200" />
                    <p className="text-sm font-medium">No records indexed yet.</p>
                 </div>
               ) : (
                 records.sort((a,b) => b.year - a.year || b.semester.localeCompare(a.semester)).map((record) => (
                   <div key={record.id} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors">
                     <div>
                       <p className="text-sm font-bold text-slate-800">{record.subject}</p>
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{record.semester} {record.year}</p>
                     </div>
                     <div className="flex items-center gap-4">
                        <span className={`text-lg font-black ${record.grade >= 75 ? 'text-blue-600' : 'text-orange-500'}`}>{record.grade}%</span>
                        <div className="w-16 bg-slate-200 h-1.5 rounded-full overflow-hidden hidden sm:block">
                          <div className={`h-full ${record.grade >= 75 ? 'bg-blue-500' : 'bg-orange-500'}`} style={{ width: `${record.grade}%` }}></div>
                        </div>
                     </div>
                   </div>
                 ))
               )}
             </div>
           </section>

           {/* AI Analysis Section */}
           <section className="flex flex-col gap-8">
             <div className="bg-blue-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-blue-600/20 flex flex-col justify-between min-h-[160px]">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Performance Analytics</h3>
                  <p className="text-lg font-medium leading-relaxed">Leverage Google Gemini AI to generate insights based on historical academic data.</p>
                </div>
                <button
                  onClick={analyzePerformance}
                  disabled={analyzing || records.length === 0}
                  className="mt-6 w-full py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all disabled:opacity-50 flex items-center justify-center"
                >
                  {analyzing ? (
                    <span className="flex items-center animate-pulse"><BarChart3 size={18} className="mr-2" /> Processing...</span>
                  ) : (
                    <span className="flex items-center"><BarChart3 size={18} className="mr-2" /> Generate AI Report</span>
                  )}
                </button>
             </div>

             {insights ? (
               <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm space-y-6 animate-in slide-in-from-right-4 duration-500">
                  <div className="flex justify-between items-start">
                     <div>
                       <h2 className="text-slate-900 font-bold text-xl tracking-tight">AI Assessment</h2>
                       <p className="text-slate-400 text-xs mt-1 uppercase font-bold tracking-widest">Performance Summary</p>
                     </div>
                     <div className="bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 text-center">
                        <span className="block text-[8px] uppercase font-bold text-emerald-400 tracking-widest mb-0.5">Rating</span>
                        <span className="text-xl font-black text-emerald-600">{insights.averageGrade}%</span>
                     </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{insights.summary}</p>
                  <div className="space-y-3 pt-4 border-t border-slate-50">
                     <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Tactical Recommendations</h3>
                     <div className="space-y-2">
                       {insights.recommendations.map((rec, i) => (
                         <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl text-xs font-medium text-slate-700">
                           <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" /> {rec}
                         </div>
                       ))}
                     </div>
                  </div>
               </div>
             ) : (
               <div className="flex-grow flex items-center justify-center p-12 border-2 border-dashed border-slate-200 rounded-[2.5rem]">
                  <p className="text-slate-400 text-sm font-medium italic">Execute analysis to view intelligence breakdown</p>
               </div>
             )}
           </section>
        </div>
      </main>

      {showAddRecord && (
        <AcademicRecordForm 
          studentId={student.id} 
          onClose={() => setShowAddRecord(false)} 
        />
      )}
    </div>
  );
}
