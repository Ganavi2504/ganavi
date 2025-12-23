
import React, { useState, useCallback } from 'react';
import VideoPlayer from './components/VideoPlayer';
import DetectionList from './components/DetectionList';
import { analyzeFrame } from './services/geminiService';
import { Detection } from './types';

const App: React.FC = () => {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [detections, setDetections] = useState<Detection[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      setDetections([]);
    }
  };

  const onVideoPause = useCallback(async (base64Frame: string) => {
    setIsAnalyzing(true);
    setDetections([]); // Clear old detections while loading
    try {
      const results = await analyzeFrame(base64Frame);
      setDetections(results);
    } catch (err) {
      console.error("Analysis failed", err);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const onVideoPlay = useCallback(() => {
    setDetections([]);
    setIsAnalyzing(false);
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center max-w-7xl mx-auto">
      {/* Header */}
      <header className="w-full flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              ShopSense AI
            </h1>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">Intelligent Video Shopping</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <label className="group relative cursor-pointer overflow-hidden px-6 py-3 rounded-full bg-white text-slate-900 font-bold hover:bg-cyan-500 hover:text-white transition-all active:scale-95 shadow-xl">
            <input 
              type="file" 
              accept="video/*" 
              onChange={handleVideoUpload} 
              className="absolute inset-0 opacity-0 cursor-pointer" 
            />
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Upload Video
            </div>
          </label>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass rounded-3xl p-4 shadow-inner">
            <VideoPlayer 
              src={videoUrl || ''} 
              onPause={onVideoPause} 
              onPlay={onVideoPlay} 
              detections={detections}
            />
          </div>
          
          <div className="glass rounded-2xl p-6 border-l-4 border-l-cyan-500">
            <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
              <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              How it works
            </h4>
            <p className="text-slate-400 leading-relaxed text-sm">
              Upload any fashion or lifestyle video. When you see something you like, simply 
              <span className="text-white font-semibold"> pause the video</span>. Our AI will automatically 
              analyze the scene, identify products, and find matching shopping links for you.
            </p>
          </div>
        </div>

        <div className="lg:col-span-1 h-full">
          <DetectionList detections={detections} isLoading={isAnalyzing} />
        </div>
      </main>

      {/* Footer / Credit */}
      <footer className="mt-16 text-slate-600 text-xs border-t border-white/5 pt-8 w-full text-center">
        Powered by ShopSense AI & Gemini Vision. © 2024 Intelligent Retail Solutions.
      </footer>
    </div>
  );
};

export default App;
