import React, { useState } from 'react';
import Header from './components/Header';
import UploadZone from './components/UploadZone';
import Editor from './components/Editor';
import { ImageFile } from './types';
import { Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [image, setImage] = useState<ImageFile | null>(null);

  const handleImageSelected = (file: ImageFile) => {
    setImage(file);
  };

  const handleReset = () => {
    setImage(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Header />
      
      <main className="flex-1 flex flex-col">
        {!image ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 animate-in fade-in zoom-in duration-500">
            <div className="text-center mb-10 max-w-2xl">
              <div className="inline-flex items-center justify-center p-2 bg-indigo-50 rounded-full mb-6">
                 <span className="px-3 py-1 text-xs font-semibold text-indigo-700 uppercase tracking-wide">
                   Powered by Gemini 2.5 Flash
                 </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                Remove Backgrounds <br/>
                <span className="text-indigo-600">in Seconds</span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Upload an image to automatically remove the background or replace it with something entirely new using advanced generative AI.
              </p>
            </div>
            
            <UploadZone onImageSelected={handleImageSelected} />
            
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center max-w-4xl mx-auto w-full px-4">
              {[
                { title: 'Automatic', desc: 'Instant detection of subjects' },
                { title: 'High Quality', desc: 'Preserves edge details' },
                { title: 'Creative', desc: 'Generate new backgrounds' },
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                  <div className="w-8 h-8 mx-auto bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-3">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 bg-slate-50 animate-in slide-in-from-bottom-4 duration-500">
            <Editor image={image} onReset={handleReset} />
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} ClearCut AI. Built with React, Tailwind, and Gemini.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;