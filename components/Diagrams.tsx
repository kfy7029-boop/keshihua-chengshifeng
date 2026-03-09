
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Wind, Building, Search, FileText, CheckCircle, ArrowRight } from 'lucide-react';

export const MorphologyInteractive = () => {
  const [bcr, setBcr] = useState(0.4);
  
  const windSpeed = (1 - bcr) * 5;

  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
      <h3 className="font-serif text-2xl mb-6 text-slate-900">Interactive Morphology</h3>
      <div className="space-y-8">
        <div>
          <label className="block text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">
            Building Coverage Ratio (BCR): {bcr.toFixed(2)}
          </label>
          <input 
            type="range" 
            min="0.1" 
            max="0.8" 
            step="0.05" 
            value={bcr} 
            onChange={(e) => setBcr(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-academic-blue"
          />
        </div>
        
        <div className="grid grid-cols-2 gap-8">
          <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-xs font-bold text-slate-400 uppercase mb-2">Estimated Wind Speed</div>
            <div className="text-4xl font-serif text-academic-blue">{windSpeed.toFixed(1)} m/s</div>
            <div className="mt-4 h-2 bg-slate-200 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-academic-blue"
                initial={{ width: 0 }}
                animate={{ width: `${(windSpeed / 5) * 100}%` }}
              />
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative w-32 h-32 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center">
              <motion.div 
                animate={{ scale: bcr * 2 }}
                className="bg-slate-800 rounded-sm"
                style={{ width: '40px', height: '40px' }}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Wind className="text-academic-blue opacity-20" size={48} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CorrelationChart = () => {
  const data = [
    { name: 'BCR', r: -0.64, label: 'Building Coverage Ratio' },
    { name: 'BRE', r: 0.56, label: 'Breathability' },
    { name: 'SVF', r: 0.50, label: 'Sky View Factor' },
    { name: 'BARpar', r: 0.48, label: 'Breezeway Area Ratio' },
    { name: 'FAD', r: -0.39, label: 'Frontal Area Density' },
  ];

  return (
    <div className="h-[400px] w-full bg-white p-6 rounded-2xl border border-slate-200">
      <h3 className="font-serif text-xl mb-6 text-slate-900">Pearson Correlation Coefficients (r)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 20, right: 40 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
          <XAxis type="number" domain={[-1, 1]} stroke="#888" fontSize={12} />
          <YAxis dataKey="name" type="category" stroke="#888" fontSize={12} />
          <Tooltip 
            cursor={{ fill: '#f5f5f5' }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-slate-900 text-white p-3 rounded-lg shadow-xl text-xs">
                    <div className="font-bold mb-1">{payload[0].payload.label}</div>
                    <div>Correlation: {payload[0].value}</div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="r" radius={[0, 4, 4, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.r > 0 ? '#1E40AF' : '#2d2d2d'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const MetaAnalysisWorkflow = () => {
  const steps = [
    { icon: <Search size={20} />, title: "Retrieval", desc: "2393 records from Web of Science, Google Scholar" },
    { icon: <FileText size={20} />, title: "Screening", desc: "134 articles eligible for review" },
    { icon: <CheckCircle size={20} />, title: "Selection", desc: "18 rigorously selected studies" },
    { icon: <Wind size={20} />, title: "Synthesis", desc: "Pooled effect sizes & meta-regression" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {steps.map((step, i) => (
        <div key={i} className="relative">
          <div className="p-6 bg-white rounded-xl border border-slate-200 h-full flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-academic-blue mb-4 border border-slate-100">
              {step.icon}
            </div>
            <h4 className="font-serif text-lg mb-2 text-slate-900">{step.title}</h4>
            <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
          </div>
          {i < steps.length - 1 && (
            <div className="hidden md:flex absolute top-1/2 -right-2 transform -translate-y-1/2 z-10 text-slate-300">
              <ArrowRight size={20} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

