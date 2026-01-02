
import React, { useState } from 'react';
import { GeneratedAccount, AIRating, Service } from '../types';

interface AccountDisplayProps {
  account: GeneratedAccount;
  insights: AIRating | null;
  service: Service;
}

const AccountDisplay: React.FC<AccountDisplayProps> = ({ account, insights, service }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Account Info Card */}
      <div className="p-8 rounded-3xl bg-slate-900/50 border border-amber-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4">
           <span className="vip-gradient px-4 py-1 rounded-full text-xs font-black text-slate-900 uppercase">
             VIP ACCESS
           </span>
        </div>
        
        <div className="flex items-center gap-4 mb-8">
          <div 
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-xl"
            style={{ backgroundColor: service.color }}
          >
            <i className={service.icon}></i>
          </div>
          <div>
            <h2 className="text-3xl font-black">{service.name}</h2>
            <p className="text-amber-500 text-sm font-semibold">Tier: {account.tier}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs text-slate-500 uppercase font-bold">Email Address</label>
            <div className="flex items-center gap-2 p-3 bg-slate-800 rounded-xl border border-slate-700">
              <span className="flex-1 truncate font-mono text-sm">{account.email}</span>
              <button onClick={() => copyToClipboard(account.email)} className="hover:text-amber-500 transition-colors">
                <i className="fa-regular fa-copy"></i>
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs text-slate-500 uppercase font-bold">Access Token / Password</label>
            <div className="flex items-center gap-2 p-3 bg-slate-800 rounded-xl border border-slate-700">
              <span className="flex-1 truncate font-mono text-sm">
                {showPassword ? account.password : '••••••••••••••••'}
              </span>
              <button onClick={() => setShowPassword(!showPassword)} className="hover:text-amber-500 transition-colors">
                <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
              <button onClick={() => copyToClipboard(account.password)} className="hover:text-amber-500 transition-colors">
                <i className="fa-regular fa-copy"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between text-xs text-slate-500 border-t border-slate-800 pt-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span>Status: Active & Verified</span>
          </div>
          <span>Valid until: {account.expiresAt}</span>
        </div>
      </div>

      {/* AI Insights Card */}
      {insights && (
        <div className="p-8 rounded-3xl glass border border-blue-500/20 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <i className="fa-solid fa-sparkles text-blue-400"></i>
            <h3 className="text-xl font-bold">Gemini AI Insights</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <p className="text-slate-300 text-sm leading-relaxed italic">
                "{insights.vipInsights}"
              </p>
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase">Expert Recommendations</h4>
                <ul className="grid grid-cols-1 gap-2">
                  {insights.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-400 bg-slate-800/50 p-2 rounded-lg">
                      <i className="fa-solid fa-lightbulb text-amber-500 mt-0.5"></i>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
              <div className="relative w-24 h-24 mb-3">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-slate-800"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={251.2}
                    strokeDashoffset={251.2 - (251.2 * insights.securityScore) / 100}
                    className="text-blue-500 transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-black text-2xl">
                  {insights.securityScore}%
                </div>
              </div>
              <span className="text-[10px] uppercase font-black text-blue-400 tracking-widest text-center">
                Security Reliability
              </span>
            </div>
          </div>
        </div>
      )}

      {copied && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 px-6 py-3 bg-amber-500 text-slate-900 font-bold rounded-full shadow-2xl animate-bounce">
          Copied to clipboard!
        </div>
      )}
    </div>
  );
};

export default AccountDisplay;
