import { useState, useEffect } from 'react';
import { db } from './lib/firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { Student } from './types';
import { StudentList } from './components/StudentList';
import { StudentDetail } from './components/StudentDetail';
import { StudentForm } from './components/StudentForm';
import { StudentSearch } from './components/StudentSearch';
import { Plus, GraduationCap, LayoutDashboard, Users, UserPlus } from 'lucide-react';

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'students'), orderBy('lastName', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const studentData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Student));
      setStudents(studentData);
      setFilteredStudents(studentData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSearch = (query: string) => {
    const q = query.toLowerCase();
    const filtered = students.filter(s => 
      s.firstName.toLowerCase().includes(q) || 
      s.lastName.toLowerCase().includes(q) || 
      s.studentId.toLowerCase().includes(q)
    );
    setFilteredStudents(filtered);
  };

  if (selectedStudent) {
    return <StudentDetail student={selectedStudent} onBack={() => setSelectedStudent(null)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white flex flex-col">
      {/* Header Navigation */}
      <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-40 flex items-center justify-between px-4 sm:px-8 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">Σ</div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-800">
            EduPulse <span className="text-slate-400 font-normal hidden sm:inline">| Student Management</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500 mr-4">
            <a href="#" className="text-blue-600">Directory</a>
            <a href="#" className="hover:text-slate-800 transition-colors">Analytics</a>
            <a href="#" className="hover:text-slate-800 transition-colors">Console</a>
          </div>
          
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-semibold flex items-center shadow-lg shadow-blue-600/20 hover:bg-blue-700 active:scale-95 transition-all"
          >
            <UserPlus className="mr-2" size={16} /> Enroll Student
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 flex-grow">
        <header className="mb-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-4xl font-bold tracking-tight text-slate-900">Academic Directory</h1>
              <p className="text-slate-500 font-medium">Manage student profiles, academic records, and performance data.</p>
            </div>
            <div className="w-full lg:w-[400px]">
              <StudentSearch onSearch={handleSearch} />
            </div>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="bg-white border border-slate-200 px-6 py-4 rounded-3xl shadow-sm flex items-center gap-4 min-w-[200px]">
               <div className="p-2.5 bg-blue-50 text-blue-600 rounded-2xl">
                 <Users size={20} />
               </div>
               <div>
                 <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Total Enrollment</span>
                 <span className="text-2xl font-bold text-slate-800">{students.length}</span>
               </div>
            </div>
            <div className="bg-white border border-slate-200 px-6 py-4 rounded-3xl shadow-sm flex items-center gap-4 min-w-[200px]">
               <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-2xl">
                 <LayoutDashboard size={20} />
               </div>
               <div>
                 <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Active Status</span>
                 <span className="text-2xl font-bold text-slate-800">{students.filter(s => s.status === 'active').length}</span>
               </div>
            </div>
          </div>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin" />
            <p className="text-slate-400 text-sm font-medium">Accessing Records...</p>
          </div>
        ) : (
          <StudentList students={filteredStudents} onSelect={setSelectedStudent} />
        )}
      </main>

      {showForm && <StudentForm onClose={() => setShowForm(false)} />}
      
      <footer className="h-8 bg-slate-800 text-slate-400 px-4 sm:px-8 flex items-center justify-between text-[10px] tracking-wide uppercase font-medium">
        <div className="flex gap-4">
           <span>System Status: Online</span>
           <span className="text-slate-600 hidden sm:inline">|</span>
           <span className="hidden sm:inline">Directory Latency: 14ms</span>
        </div>
        <div>
           &copy; 2024 EduTrack Pro
        </div>
      </footer>
    </div>
  );
}
