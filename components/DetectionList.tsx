
import React from 'react';
import { Detection } from '../types';

interface DetectionListProps {
  detections: Detection[];
  isLoading: boolean;
}

const DetectionList: React.FC<DetectionListProps> = ({ detections, isLoading }) => {
  if (isLoading) {
    return (
      <div className="glass rounded-2xl p-6 flex flex-col items-center justify-center space-y-4 h-full min-h-[400px]">
        <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-cyan-400 font-medium">Analyzing video frame...</p>
        <p className="text-slate-400 text-sm text-center">Identifying products with ShopSense AI</p>
      </div>
    );
  }

  if (detections.length === 0) {
    return (
      <div className="glass rounded-2xl p-6 flex flex-col items-center justify-center h-full min-h-[400px] text-center">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold mb-2">No items detected yet</h3>
        <p className="text-slate-400 text-sm">Pause the video to search for products in the current scene.</p>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl p-6 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Detected Products
        </h3>
        <span className="bg-slate-800 text-slate-300 text-xs px-2 py-1 rounded-full">
          {detections.length} Items Found
        </span>
      </div>

      <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
        {detections.map((d) => (
          <div 
            key={d.id}
            className="p-4 bg-slate-800/50 hover:bg-slate-800 rounded-xl border border-white/5 transition-all group hover:border-cyan-500/50"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                  {d.label}
                </h4>
                <div className="mt-2 flex items-center gap-2">
                   <button 
                    onClick={() => window.open(d.shoppingUrl, '_blank')}
                    className="text-xs bg-cyan-600 hover:bg-cyan-500 text-white px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
                  >
                    View Product
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="w-12 h-12 bg-slate-700/50 rounded-lg flex items-center justify-center text-cyan-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DetectionList;
