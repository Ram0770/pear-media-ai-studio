import React, { useState, useRef } from 'react';
import { analyzeImage, generateImage } from '../utils/apiHelpers';
import ImageCard from './ImageCard';
import { UploadCloud, Wand2, ImageIcon } from 'lucide-react';

export default function WorkflowImage() {
  const [base64Img, setBase64Img] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [generatedImg, setGeneratedImg] = useState('');
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // reset states
    setAnalysis(null);
    setGeneratedImg('');
    setError('');
    
    const reader = new FileReader();
    reader.onload = (event) => {
      setBase64Img(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!base64Img) return;
    setError('');
    setIsAnalyzing(true);
    try {
      const result = await analyzeImage(base64Img);
      setAnalysis(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerate = async () => {
    if (!analysis) return;
    setError('');
    setIsGenerating(true);
    
    // Construct Prompt based on Analysis
    const prompt = `A ${analysis.style} style image of ${analysis.subject} with ${analysis.lighting} lighting and ${analysis.colors} color palette. Highest quality, highly detailed.`;
    
    try {
      const url = await generateImage(prompt);
      setGeneratedImg(url);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-pear-green">Style Lab</h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Upload an image, let AI analyze its composition, and generate stunning variants in a similar aesthetic.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Upload & Analysis Trigger */}
        <div className="space-y-6">
          <div 
            className="w-full aspect-square md:aspect-video rounded-3xl border-2 border-dashed border-white/20 bg-black/40 hover:bg-black/60 transition-colors flex flex-col items-center justify-center cursor-pointer overflow-hidden relative group"
            onClick={() => fileInputRef.current?.click()}
          >
            {base64Img ? (
              <img src={base64Img} alt="Upload preview" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
            ) : (
              <div className="flex flex-col items-center justify-center p-6 text-center space-y-4">
                <div className="bg-white/10 p-4 rounded-full text-white">
                  <UploadCloud size={32} />
                </div>
                <div>
                  <p className="font-semibold text-white">Click to upload an image</p>
                  <p className="text-sm text-gray-400">JPG, PNG, WebP (max 5MB)</p>
                </div>
              </div>
            )}
            {base64Img && (
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <span className="bg-black/80 px-4 py-2 rounded-lg font-medium text-white shadow-xl backdrop-blur-sm">
                  Change Image
                </span>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept="image/*" 
              className="hidden" 
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!base64Img || isAnalyzing || !!analysis}
            className="w-full bg-pear-green text-black font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#e4fc74] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl hover:-translate-y-1"
          >
            {isAnalyzing ? (
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <Wand2 size={20} />
            )}
            {isAnalyzing ? 'Extracting Style DNA...' : analysis ? 'Analysis Complete' : 'Analyze Image'}
          </button>
          {error && <div className="text-red-400 font-medium bg-red-900/20 py-2 px-4 rounded-lg">{error}</div>}
        </div>

        {/* Results & Generation Trigger */}
        <div className="space-y-6 flex flex-col h-full">
          {analysis ? (
             <div className="bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl backdrop-blur-md animate-in zoom-in-95 flex-1 glass-panel">
               <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Extracted DNA</h3>
               <div className="space-y-4">
                 <div className="space-y-1">
                   <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Main Subject</p>
                   <p className="text-white bg-white/5 px-3 py-2 rounded-lg">{analysis.subject}</p>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Style</p>
                    <p className="text-white bg-white/5 px-3 py-2 rounded-lg">{analysis.style}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Lighting</p>
                    <p className="text-white bg-white/5 px-3 py-2 rounded-lg">{analysis.lighting}</p>
                  </div>
                 </div>
                 <div className="space-y-1">
                   <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Color Palette</p>
                   <p className="text-white bg-white/5 px-3 py-2 rounded-lg">{analysis.colors}</p>
                 </div>
               </div>

               <button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full mt-8 bg-white text-black font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-1"
                >
                  {isGenerating ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <ImageIcon size={20} />
                  )}
                  {isGenerating ? 'Synthesizing Variant...' : 'Generate New Variant'}
                </button>
             </div>
          ) : (
            <div className="bg-black/20 border border-white/5 rounded-3xl p-6 h-full flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-gray-600 mb-4">
                <Wand2 size={24} />
              </div>
              <p className="text-gray-400">Waiting for image analysis...</p>
            </div>
          )}
        </div>
      </div>

      {generatedImg && (
        <div className="mt-16 space-y-6 pt-12 border-t border-white/10 animate-in fade-in zoom-in duration-500 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-center text-white">Generated Variant</h3>
          <ImageCard imageUrl={generatedImg} altText="Generated variant" />
        </div>
      )}
    </div>
  );
}
