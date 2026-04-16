import React, { useState } from 'react';
import { getEnhancedPrompt, generateImage } from '../utils/apiHelpers';
import ImageCard from './ImageCard';
import { Wand2, Image as ImageIcon, Copy, CheckCircle } from 'lucide-react';

export default function WorkflowText() {
  const [inputPrompt, setInputPrompt] = useState('');
  const [enhancedPrompt, setEnhancedPrompt] = useState('');
  const [generatedImg, setGeneratedImg] = useState('');
  
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleEnhance = async () => {
    if (!inputPrompt) return;
    setError('');
    setIsEnhancing(true);
    try {
      const result = await getEnhancedPrompt(inputPrompt);
      setEnhancedPrompt(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(enhancedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGenerate = async () => {
    if (!enhancedPrompt) return;
    setError('');
    setIsGenerating(true);
    setGeneratedImg('');
    try {
      const url = await generateImage(enhancedPrompt);
      setGeneratedImg(url);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Creative Studio</h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Transform simple ideas into cinematic, highly-detailed imagery using AI-powered prompt enhancement.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-sm flex flex-col space-y-4">
          <label className="text-sm font-semibold text-gray-300">1. Base Concept</label>
          <textarea
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            disabled={isEnhancing || isGenerating}
            placeholder="e.g. A cat drinking coffee on mars..."
            className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:ring-2 focus:ring-pear-green focus:border-transparent outline-none resize-none transition-all"
          />
          <button
            onClick={handleEnhance}
            disabled={!inputPrompt || isEnhancing || isGenerating}
            className="w-full bg-pear-green text-black font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#e4fc74] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isEnhancing ? (
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <Wand2 size={20} />
            )}
            {isEnhancing ? 'Enhancing...' : 'Enhance Prompt'}
          </button>
          {error && <div className="text-red-400 text-sm font-medium">{error}</div>}
        </div>

        {/* Enhanced Section */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-sm flex flex-col space-y-4">
          <div className="flex justify-between items-end">
            <label className="text-sm font-semibold text-gray-300">2. Cinematographer's Prompt</label>
            {enhancedPrompt && (
              <button onClick={handleCopy} className="text-gray-400 hover:text-white transition-colors" title="Copy text">
                {copied ? <CheckCircle size={18} className="text-pear-green" /> : <Copy size={18} />}
              </button>
            )}
          </div>
          <textarea
            value={enhancedPrompt}
            onChange={(e) => setEnhancedPrompt(e.target.value)}
            disabled={isGenerating}
            placeholder="Your enhanced prompt will appear here and can be edited..."
            className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all"
          />
          <button
            onClick={handleGenerate}
            disabled={!enhancedPrompt || isGenerating}
            className="w-full bg-white text-black font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <ImageIcon size={20} />
            )}
            {isGenerating ? 'Synthesizing Image...' : 'Generate Art'}
          </button>
        </div>
      </div>

      {/* Output Section */}
      {generatedImg && (
        <div className="mt-12 space-y-4 flex flex-col items-center animate-in fade-in zoom-in duration-500">
          <h3 className="text-xl font-medium text-white">Final Output</h3>
          <div className="w-full max-w-2xl">
            <ImageCard imageUrl={generatedImg} />
          </div>
        </div>
      )}
    </div>
  );
}
