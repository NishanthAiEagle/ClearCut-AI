import React, { useCallback, useState } from 'react';
import { UploadCloud, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { ImageFile } from '../types';

interface UploadZoneProps {
  onImageSelected: (image: ImageFile) => void;
}

const UploadZone: React.FC<UploadZoneProps> = ({ onImageSelected }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = (file: File) => {
    setError(null);
    
    // Validate type
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (JPEG, PNG, WebP).');
      return;
    }

    // Validate size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('File size too large. Please upload an image under 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      // split base64 to get just the data for API
      // result looks like "data:image/jpeg;base64,/9j/4AAQ..."
      const base64Data = result.split(',')[1];
      
      onImageSelected({
        file,
        preview: result,
        base64Data,
        mimeType: file.type
      });
    };
    reader.onerror = () => {
      setError('Failed to read file.');
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300
          flex flex-col items-center justify-center min-h-[300px] cursor-pointer
          ${isDragging 
            ? 'border-indigo-500 bg-indigo-50/50 scale-[1.02]' 
            : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-50'
          }
        `}
        onClick={() => document.getElementById('fileInput')?.click()}
      >
        <input
          type="file"
          id="fileInput"
          className="hidden"
          accept="image/*"
          onChange={handleFileInput}
        />
        
        <div className={`p-4 rounded-full mb-4 ${isDragging ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
          <UploadCloud className="w-10 h-10" />
        </div>
        
        <h3 className="text-xl font-semibold text-slate-800 mb-2">
          Upload your image
        </h3>
        
        <p className="text-slate-500 mb-6 max-w-sm">
          Drag and drop your image here, or click to browse. 
          Supports JPG, PNG, and WebP.
        </p>

        <div className="flex gap-3 text-xs text-slate-400 font-medium">
          <span className="flex items-center"><ImageIcon className="w-3 h-3 mr-1" /> High Quality</span>
          <span className="flex items-center">•</span>
          <span>Max 10MB</span>
        </div>

        {error && (
          <div className="absolute bottom-4 left-0 right-0 px-6">
            <div className="flex items-center justify-center p-3 text-sm text-red-600 bg-red-50 rounded-lg animate-in fade-in slide-in-from-bottom-2">
              <AlertCircle className="w-4 h-4 mr-2" />
              {error}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadZone;