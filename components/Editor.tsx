import React, { useState } from 'react';
import { 
  Wand2, 
  Eraser, 
  Download, 
  RefreshCcw, 
  Check, 
  Layers, 
  ArrowRight
} from 'lucide-react';
import { ImageFile, ProcessMode } from '../types';
import Button from './Button';
import { processImageWithGemini } from '../services/gemini';

interface EditorProps {
  image: ImageFile;
  onReset: () => void;
}

const Editor: React.FC<EditorProps> = ({ image, onReset }) => {
  const [mode, setMode] = useState<ProcessMode>(ProcessMode.REMOVE);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleProcess = async () => {
    setIsProcessing(true);
    setError(null);
    try {
      const result = await processImageWithGemini(
        image.base64Data,
        image.mimeType,
        mode,
        customPrompt
      );
      setResultImage(result);
    } catch (err) {
      setError("Something went wrong while processing the image. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `clearcut-${mode.toLowerCase()}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 p-4">
      {/* Sidebar Controls */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
            <Layers className="w-5 h-5 mr-2 text-indigo-600" />
            Tools
          </h2>

          {/* Mode Selection Tabs */}
          <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
            <button
              onClick={() => { setMode(ProcessMode.REMOVE); setResultImage(null); }}
              className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-all ${
                mode === ProcessMode.REMOVE 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <div className="flex items-center justify-center">
                <Eraser className="w-4 h-4 mr-2" />
                Remove BG
              </div>
            </button>
            <button
              onClick={() => { setMode(ProcessMode.REPLACE); setResultImage(null); }}
              className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-all ${
                mode === ProcessMode.REPLACE 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
               <div className="flex items-center justify-center">
                <Wand2 className="w-4 h-4 mr-2" />
                Replace BG
              </div>
            </button>
          </div>

          {/* Tool specific controls */}
          <div className="space-y-4">
            {mode === ProcessMode.REMOVE ? (
              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 text-sm text-indigo-800">
                <p className="font-medium mb-1">Background Removal</p>
                <p className="text-indigo-600/80">
                  AI will isolate the subject and place it on a clean white background. 
                  <br /><br />
                  <span className="text-xs italic">*Note: Transparent backgrounds may be rendered as white depending on the model output.*</span>
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700">
                  Describe the new background
                </label>
                <textarea
                  className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                  rows={4}
                  placeholder="e.g. A futuristic neon city street at night, blurred background..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                />
                <p className="text-xs text-slate-500">
                  Be descriptive for the best results.
                </p>
              </div>
            )}

            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                {error}
              </div>
            )}

            <Button
              className="w-full mt-4"
              onClick={handleProcess}
              isLoading={isProcessing}
              disabled={mode === ProcessMode.REPLACE && !customPrompt.trim()}
              icon={<Wand2 className="w-4 h-4" />}
            >
              {isProcessing ? 'Processing...' : 'Generate Image'}
            </Button>
          </div>
        </div>

        {/* Action Buttons for reset */}
        <div className="flex justify-center">
          <button 
            onClick={onReset}
            className="text-sm text-slate-500 hover:text-slate-700 flex items-center px-4 py-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <RefreshCcw className="w-4 h-4 mr-2" />
            Start Over
          </button>
        </div>
      </div>

      {/* Main View Area */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Comparison / Result View */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 min-h-[500px] flex flex-col">
          
          <div className="flex-1 relative rounded-xl overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-slate-50 flex items-center justify-center">
            {/* If we have a result, show comparison or just result */}
            {resultImage ? (
              <div className="relative w-full h-full flex flex-col md:flex-row gap-2 p-2">
                 <div className="flex-1 relative group rounded-lg overflow-hidden border border-slate-200 bg-white">
                   <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm z-10">Original</div>
                   <img src={image.preview} alt="Original" className="w-full h-full object-contain" />
                 </div>
                 <div className="flex items-center justify-center text-slate-400">
                    <ArrowRight className="w-6 h-6 rotate-90 md:rotate-0" />
                 </div>
                 <div className="flex-1 relative group rounded-lg overflow-hidden border border-indigo-200 bg-white shadow-[0_0_15px_rgba(79,70,229,0.1)]">
                   <div className="absolute top-2 left-2 bg-indigo-600 text-white text-xs px-2 py-1 rounded shadow-sm z-10 flex items-center">
                    <Wand2 className="w-3 h-3 mr-1" />
                    AI Result
                   </div>
                   <img src={resultImage} alt="Processed" className="w-full h-full object-contain" />
                 </div>
              </div>
            ) : (
               <div className="relative w-full h-full p-4">
                 <img src={image.preview} alt="Original" className="w-full h-full object-contain rounded-lg" />
                 {isProcessing && (
                   <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center rounded-lg z-20">
                     <div className="text-center">
                       <div className="inline-block relative w-16 h-16 mb-4">
                         <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-200 rounded-full"></div>
                         <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                       </div>
                       <p className="text-slate-800 font-medium animate-pulse">
                         AI is working magic...
                       </p>
                     </div>
                   </div>
                 )}
               </div>
            )}
          </div>

          {/* Footer Actions */}
          {resultImage && (
            <div className="mt-2 p-2 border-t border-slate-100 flex justify-end">
              <Button onClick={handleDownload} variant="primary" icon={<Download className="w-4 h-4" />}>
                Download Result
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Editor;