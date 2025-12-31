
import React, { useState, useEffect } from 'react';
import { UserRole, Student, Notice, FeeRecord } from '../types';
import { MOCK_STUDENTS, MOCK_NOTICES } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { checkOverdueFeesAndDraftMessage } from '../services/geminiService';

interface DashboardProps {
  role: UserRole;
}

const Dashboard: React.FC<DashboardProps> = ({ role }) => {
  const [fees, setFees] = useState<FeeRecord[]>([
    { id: 'f1', studentId: '1', amount: 4500, dueDate: '2024-03-01', status: 'OVERDUE', monthsOverdue: 4 },
    { id: 'f2', studentId: '2', amount: 3200, dueDate: '2024-05-01', status: 'PAID', monthsOverdue: 0 },
    { id: 'f3', studentId: '3', amount: 5500, dueDate: '2024-02-01', status: 'OVERDUE', monthsOverdue: 5 },
  ]);

  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'FEES' | 'REPORTS' | 'NOTICES'>('OVERVIEW');
  const [reminders, setReminders] = useState<{ [key: string]: string }>({});

  const handleSendReminder = async (fee: FeeRecord) => {
    const student = MOCK_STUDENTS.find(s => s.id === fee.studentId);
    if (!student) return;
    
    alert(`Sending AI-drafted message to ${student.parentName}...`);
    const message = await checkOverdueFeesAndDraftMessage(student.parentName, fee.monthsOverdue, fee.amount);
    setReminders(prev => ({ ...prev, [fee.id]: message }));
    alert("Message Sent: " + message);
  };

  const progressData = [
    { subject: 'Maths', score: 85 },
    { subject: 'Science', score: 78 },
    { subject: 'English', score: 92 },
    { subject: 'Urdu', score: 88 },
    { subject: 'Hindi', score: 82 },
    { subject: 'SST', score: 75 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Welcome back!</h1>
          <p className="text-slate-500">Daffodil Academy Portal - Nursery to 8th (Bijnor)</p>
        </div>
        <div className="flex bg-white rounded-lg p-1 border border-slate-200 shadow-sm">
          <button 
            onClick={() => setActiveTab('OVERVIEW')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'OVERVIEW' ? 'bg-amber-400 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Overview
          </button>
          {(role === 'ADMIN' || role === 'PARENT') && (
            <button 
              onClick={() => setActiveTab('FEES')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'FEES' ? 'bg-amber-400 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Fees
            </button>
          )}
          <button 
            onClick={() => setActiveTab('REPORTS')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'REPORTS' ? 'bg-amber-400 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Reports
          </button>
        </div>
      </div>

      {activeTab === 'OVERVIEW' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Stats Cards */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Active Students</p>
            <h3 className="text-2xl font-bold mt-1">482</h3>
            <div className="mt-4 flex items-center text-emerald-600 text-xs">
              <span className="font-semibold">+12%</span>
              <span className="ml-1 text-slate-400">from last term</span>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Monthly Attendance</p>
            <h3 className="text-2xl font-bold mt-1">94%</h3>
            <div className="mt-4 flex items-center text-emerald-600 text-xs">
              <span className="font-semibold">+2%</span>
              <span className="ml-1 text-slate-400">consistent growth</span>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Unpaid Fees (High Risk)</p>
            <h3 className="text-2xl font-bold mt-1 text-rose-500">14 Cases</h3>
            <div className="mt-4 flex items-center text-rose-600 text-xs font-semibold">
              Action Required
            </div>
          </div>

          {/* Recent Notices */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h4 className="font-semibold text-slate-800">Notice Board</h4>
              <button className="text-xs text-amber-600 font-bold hover:underline">View All</button>
            </div>
            <div className="divide-y divide-slate-100">
              {MOCK_NOTICES.map(notice => (
                <div key={notice.id} className="p-4 hover:bg-slate-50 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-1">
                    <h5 className="font-medium text-slate-900 group-hover:text-amber-600 transition-colors">{notice.title}</h5>
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                      notice.type === 'HOLIDAY' ? 'bg-blue-100 text-blue-700' : 
                      notice.type === 'EXAM' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {notice.type}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-1">{notice.content}</p>
                  <p className="text-[10px] text-slate-400 mt-2">{notice.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Holiday List */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h4 className="font-semibold text-slate-800">Upcoming Holidays</h4>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-xl flex flex-col items-center justify-center text-emerald-700">
                  <span className="text-xs font-bold">OCT</span>
                  <span className="text-lg font-bold leading-none">02</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">Gandhi Jayanti</p>
                  <p className="text-xs text-slate-500">National Holiday</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-xl flex flex-col items-center justify-center text-amber-700">
                  <span className="text-xs font-bold">OCT</span>
                  <span className="text-lg font-bold leading-none">12</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">Dussehra</p>
                  <p className="text-xs text-slate-500">School Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'FEES' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h4 className="font-semibold text-slate-800">Fee Tracker</h4>
              <p className="text-xs text-slate-500">Status and automated reminder system</p>
            </div>
            {role === 'ADMIN' && (
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors shadow-sm">
                Add Record
              </button>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold">
                <tr>
                  <th className="px-6 py-3">Student Name</th>
                  <th className="px-6 py-3">Amount</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Months Overdue</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {fees.map(fee => {
                  const student = MOCK_STUDENTS.find(s => s.id === fee.studentId);
                  return (
                    <tr key={fee.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-slate-900">{student?.name}</div>
                        <div className="text-xs text-slate-500">{student?.grade} - Roll: {student?.rollNumber}</div>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-700">₹{fee.amount}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          fee.status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                        }`}>
                          {fee.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {fee.monthsOverdue > 0 ? (
                          <span className={`text-sm font-bold ${fee.monthsOverdue >= 3 ? 'text-rose-600' : 'text-slate-600'}`}>
                            {fee.monthsOverdue} Months
                          </span>
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {fee.monthsOverdue >= 3 && role === 'ADMIN' ? (
                          <button 
                            onClick={() => handleSendReminder(fee)}
                            className="text-xs bg-rose-500 hover:bg-rose-600 text-white font-bold px-3 py-1.5 rounded-lg transition-all shadow-sm"
                          >
                            Send Alert
                          </button>
                        ) : fee.status === 'PAID' ? (
                          <button className="text-xs text-emerald-600 hover:underline font-bold">Download Receipt</button>
                        ) : (
                          <button className="text-xs text-amber-600 hover:underline font-bold">Pay Now</button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'REPORTS' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-semibold text-slate-800 mb-6">Student Academic Performance</h4>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={progressData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="subject" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{ fill: '#F8FAFC' }}
                  />
                  <Bar dataKey="score" radius={[6, 6, 0, 0]} barSize={40}>
                    {progressData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.score >= 80 ? '#10B981' : entry.score >= 60 ? '#FCD34D' : '#F43F5E'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 justify-center">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-xs text-slate-500 font-medium">Excellent (&gt;80)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <span className="text-xs text-slate-500 font-medium">Good (60-80)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <span className="text-xs text-slate-500 font-medium">Needs Work (&lt;60)</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
            <h4 className="font-semibold text-slate-800 mb-4">Subject-wise Summary</h4>
            <div className="space-y-4 flex-1">
              {progressData.map(item => (
                <div key={item.subject}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-medium text-slate-700">{item.subject}</span>
                    <span className="text-sm font-bold text-slate-900">{item.score}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        item.score >= 80 ? 'bg-emerald-500' : item.score >= 60 ? 'bg-amber-400' : 'bg-rose-500'
                      }`}
                      style={{ width: `${item.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center">
                  <span className="text-[10px] text-white font-bold">AI</span>
                </div>
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Teacher Feedback (AI Assisted)</span>
              </div>
              <p className="text-sm text-slate-600 italic">
                "Aarav is showing exceptional skills in Mathematics and Urdu. We recommend focusing slightly more on SST to balance the overall score. Great consistency across all subjects!"
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
