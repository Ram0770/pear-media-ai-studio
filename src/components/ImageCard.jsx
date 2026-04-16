import React from 'react';
import { Download } from 'lucide-react';

export default function ImageCard({ imageUrl, altText = "Generated Image", onLoad }) {
  if (!imageUrl) return null;

  const handleDownload = () => {
    // Simple fetch and download utility
    fetch(imageUrl)
      .then(r => r.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `pear-studio-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      })
      .catch(err => console.error('Download failed:', err));
  };

  return (
    <div className="relative group overflow-hidden rounded-2xl glass-panel border border-white/10 shadow-2xl transition-all duration-300 hover:shadow-pear-green/20">
      <img 
        src={imageUrl} 
        alt={altText} 
        onLoad={onLoad}
        className="w-full h-auto object-cover transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <button 
          onClick={handleDownload}
          className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md rounded-full px-4 py-2 flex items-center justify-center gap-2 text-sm font-medium w-full transition-colors"
        >
          <Download size={16} />
          Download High-Res
        </button>
      </div>
    </div>
  );
}
