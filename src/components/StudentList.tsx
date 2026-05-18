import React from 'react';
import { Student } from '../types';
import { User, ChevronRight, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

interface StudentListProps {
  students: Student[];
  onSelect: (student: Student) => void;
}

export function StudentList({ students, onSelect }: StudentListProps) {
  if (students.length === 0) {
    return (
      <div className="py-24 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
           <User size={32} className="text-slate-300" />
        </div>
        <h3 className="text-slate-900 font-bold text-xl tracking-tight">No records found</h3>
        <p className="text-slate-400 text-sm mt-1">Refine your search parameters or enroll a new student.</p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {students.map((student, index) => (
        <motion.div
          key={student.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => onSelect(student)}
          className="group bg-white rounded-[2rem] p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-500/20 transition-all cursor-pointer relative"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 font-bold text-sm">
                {student.firstName[0]}{student.lastName[0]}
              </div>
              <div className="space-y-0.5">
                <h3 className="font-bold text-slate-800 line-clamp-1">{student.firstName} {student.lastName}</h3>
                <p className="text-xs font-mono text-slate-400 tracking-tighter">ID: {student.studentId}</p>
              </div>
            </div>
            <ChevronRight className="text-slate-200 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" size={18} />
          </div>
          
          <div className="mt-8 flex items-center justify-between border-t border-slate-50 pt-4">
            <div className="flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <GraduationCap size={14} className="mr-2 text-blue-500" />
              Grade {student.gradeLevel}
            </div>
            <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-widest ${
              student.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
            }`}>
              {student.status}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
