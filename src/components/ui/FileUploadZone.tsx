import React, { useState, useRef } from 'react';
import { UploadCloud, File, Image as ImageIcon, X, CheckCircle2 } from 'lucide-react';

interface FileUploadZoneProps {
  label: string;
  accept?: string;
  value?: string;
  onChange: (value: string) => void;
  helperText?: string;
  type?: 'image' | 'document';
}

export function FileUploadZone({
  label,
  accept,
  value,
  onChange,
  helperText,
  type = 'document',
}: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const Icon = type === 'image' ? ImageIcon : File;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    // Simulate an upload process
    setIsUploading(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          // For now, mock the URL with the file name or a placeholder
          const mockUrl = type === 'image' 
            ? `https://via.placeholder.com/800x600?text=${encodeURIComponent(file.name)}`
            : `/mock-path/${encodeURIComponent(file.name)}`;
          onChange(mockUrl);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">
        {label}
      </label>
      
      <div
        className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 transition-all duration-200 ease-in-out ${
          isDragging
            ? 'border-primary-500 bg-primary-50 dark:border-primary-400 dark:bg-primary-900/20'
            : value
            ? 'border-success-500 bg-success-50 dark:border-success-500/50 dark:bg-success-900/10'
            : 'border-secondary-300 hover:border-primary-400 hover:bg-secondary-50 dark:border-secondary-700 dark:hover:border-primary-500 dark:hover:bg-secondary-800/50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !value && !isUploading && fileInputRef.current?.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept={accept}
          onChange={handleChange}
        />

        {isUploading ? (
          <div className="flex w-full flex-col items-center space-y-3">
            <div className="h-10 w-10 animate-bounce text-primary-500">
              <UploadCloud className="h-full w-full" />
            </div>
            <div className="w-full max-w-xs overflow-hidden rounded-full bg-secondary-200 dark:bg-secondary-700">
              <div
                className="h-2 rounded-full bg-primary-500 transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm font-medium text-secondary-600 dark:text-secondary-400">
              Uploading... {progress}%
            </p>
          </div>
        ) : value ? (
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center space-x-3 truncate">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-success-100 text-success-600 dark:bg-success-900/30 dark:text-success-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="truncate">
                <p className="truncate text-sm font-medium text-secondary-900 dark:text-white">
                  File uploaded successfully
                </p>
                <p className="truncate text-xs text-secondary-500 dark:text-secondary-400">
                  {value}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={clearFile}
              className="ml-4 rounded-full p-1.5 text-secondary-400 hover:bg-secondary-200 hover:text-error-600 dark:hover:bg-secondary-700 dark:hover:text-error-400 transition-colors"
              title="Remove file"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-2 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600 transition-transform duration-200 group-hover:scale-110 dark:bg-primary-900/30 dark:text-primary-400">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-secondary-900 dark:text-white">
                <span className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
                  Click to upload
                </span>{' '}
                or drag and drop
              </p>
              <p className="mt-1 text-xs text-secondary-500 dark:text-secondary-400">
                {helperText || 'Any valid file format'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
