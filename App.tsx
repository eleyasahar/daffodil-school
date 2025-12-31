
import React, { useState } from 'react';
import { UserRole } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [userName, setUserName] = useState<string>('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setUserName(role === 'ADMIN' ? 'Admin Officer' : role === 'TEACHER' ? 'Mrs. Sarah Ahmad' : 'Mr. Raj Sharma');
  };

  const handleLogout = () => {
    setUserRole(null);
    setUserName('');
  };

  if (!userRole) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 border border-slate-100">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-amber-400 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-amber-200 mb-6">
              <span className="text-white text-3xl font-bold">D</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 brand">Daffodil Academy</h1>
            <p className="text-slate-500 mt-2 font-medium">Bijnor, Uttar Pradesh</p>
            <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Affiliated by Madrasa Board</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700 ml-1">Email / ID</label>
              <input 
                type="text" 
                placeholder="Enter your unique ID"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700 ml-1">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            
            <div className="pt-4 space-y-3">
              <p className="text-xs font-bold text-slate-400 text-center uppercase tracking-wider mb-2">Quick Login As</p>
              <div className="grid grid-cols-3 gap-3">
                <button 
                  onClick={() => handleLogin('ADMIN')}
                  className="bg-slate-900 text-white text-xs font-bold py-3 rounded-xl hover:bg-slate-800 transition-all shadow-sm"
                >
                  Admin
                </button>
                <button 
                  onClick={() => handleLogin('TEACHER')}
                  className="bg-emerald-500 text-white text-xs font-bold py-3 rounded-xl hover:bg-emerald-600 transition-all shadow-sm"
                >
                  Teacher
                </button>
                <button 
                  onClick={() => handleLogin('PARENT')}
                  className="bg-amber-400 text-white text-xs font-bold py-3 rounded-xl hover:bg-amber-500 transition-all shadow-sm"
                >
                  Parent
                </button>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500 italic">"Education is the most powerful weapon which you can use to change the world."</p>
          </div>
        </div>
        <p className="mt-8 text-slate-400 text-sm">© 2024 Daffodil Academy School Management System</p>
      </div>
    );
  }

  return (
    <Layout userRole={userRole} userName={userName} onLogout={handleLogout}>
      <Dashboard role={userRole} />
    </Layout>
  );
};

export default App;
