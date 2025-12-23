
import React, { useRef, useState, useEffect } from 'react';
import { Detection } from '../types';

interface VideoPlayerProps {
  src: string;
  onPause: (base64Frame: string) => void;
  onPlay: () => void;
  detections: Detection[];
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, onPause, onPlay, detections }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handlePause = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw current video frame to canvas
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert to base64
    const base64 = canvas.toDataURL('image/jpeg', 0.8).split(',')[1];
    onPause(base64);
  };

  const handlePlay = () => {
    onPlay();
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
      <video
        ref={videoRef}
        src={src}
        controls
        onPause={handlePause}
        onPlay={handlePlay}
        className="w-full h-auto block"
      />
      
      {/* Hidden canvas for frame capture */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Detection Overlay */}
      {videoRef.current?.paused && detections.length > 0 && (
        <div className="absolute inset-0 pointer-events-none">
          {detections.map((d) => (
            <div
              key={d.id}
              className={`absolute border-2 transition-all duration-300 pointer-events-auto cursor-pointer
                ${hoveredId === d.id ? 'border-yellow-400 bg-yellow-400/20 z-20 scale-105' : 'border-cyan-400 bg-cyan-400/10 z-10'}`}
              style={{
                left: `${d.xmin / 10}%`,
                top: `${d.ymin / 10}%`,
                width: `${(d.xmax - d.xmin) / 10}%`,
                height: `${(d.ymax - d.ymin) / 10}%`,
              }}
              onMouseEnter={() => setHoveredId(d.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => window.open(d.shoppingUrl, '_blank')}
            >
              <div className="absolute -top-8 left-0 bg-cyan-600 text-white px-2 py-0.5 text-xs rounded-sm whitespace-nowrap shadow-md">
                {d.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {!src && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <p className="text-slate-400">Select or upload a video to begin</p>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;
