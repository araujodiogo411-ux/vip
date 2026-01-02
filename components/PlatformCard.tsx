
import React from 'react';
import { Service } from '../types';

interface PlatformCardProps {
  service: Service;
  isSelected: boolean;
  onClick: () => void;
}

const PlatformCard: React.FC<PlatformCardProps> = ({ service, isSelected, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`relative overflow-hidden group p-6 rounded-2xl transition-all duration-300 text-left glass ${
        isSelected ? 'ring-2 ring-amber-500 scale-[1.02]' : 'hover:bg-slate-800/50'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-lg"
          style={{ backgroundColor: service.color, color: '#fff' }}
        >
          <i className={service.icon}></i>
        </div>
        <div className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
          isSelected ? 'bg-amber-500 text-slate-900' : 'bg-slate-700 text-slate-300'
        }`}>
          {service.category}
        </div>
      </div>
      
      <h3 className="text-xl font-bold mb-2 group-hover:text-amber-400 transition-colors">
        {service.name}
      </h3>
      <p className="text-sm text-slate-400 mb-4 line-clamp-2">
        {service.description}
      </p>

      <div className="space-y-1">
        {service.benefits.slice(0, 2).map((benefit, idx) => (
          <div key={idx} className="flex items-center text-xs text-slate-500">
            <i className="fa-solid fa-check text-green-500 mr-2"></i>
            {benefit}
          </div>
        ))}
      </div>

      {isSelected && (
        <div className="absolute top-0 right-0 w-8 h-8 bg-amber-500 flex items-center justify-center rounded-bl-xl shadow-md">
          <i className="fa-solid fa-check text-slate-900 text-sm"></i>
        </div>
      )}
    </button>
  );
};

export default PlatformCard;
