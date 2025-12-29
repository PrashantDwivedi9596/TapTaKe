import React from 'react';
import { FileText, Upload, Link as LinkIcon, Book } from 'lucide-react';
import { Link } from 'react-router-dom';

export const InputSelection: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 animate-fade-in">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-primary tracking-tight">TypeRead</h1>
        <p className="text-xl text-secondary max-w-lg mx-auto">
          Read smarter. Type faster. Choose your content source to begin.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
        <Link to="/paste" className="group p-6 bg-surface rounded-xl border border-transparent hover:border-primary/50 transition-all hover:shadow-lg flex flex-col items-center gap-4 text-center">
          <div className="p-4 bg-bg rounded-full text-primary group-hover:scale-110 transition-transform">
            <FileText className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text">Paste Text</h3>
            <p className="text-sm text-secondary mt-1">Copy and paste any text to read.</p>
          </div>
        </Link>

        <Link to="/upload" className="group p-6 bg-surface rounded-xl border border-transparent hover:border-primary/50 transition-all hover:shadow-lg flex flex-col items-center gap-4 text-center">
          <div className="p-4 bg-bg rounded-full text-primary group-hover:scale-110 transition-transform">
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text">Upload PDF</h3>
            <p className="text-sm text-secondary mt-1">Extract text from PDF files.</p>
          </div>
        </Link>

        <Link to="/link" className="group p-6 bg-surface rounded-xl border border-transparent hover:border-primary/50 transition-all hover:shadow-lg flex flex-col items-center gap-4 text-center">
          <div className="p-4 bg-bg rounded-full text-primary group-hover:scale-110 transition-transform">
            <LinkIcon className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text">Paste Reading Link</h3>
            <p className="text-sm text-secondary mt-1">Read directly from a web URL.</p>
          </div>
        </Link>

        <Link to="/library" className="group p-6 bg-surface rounded-xl border border-transparent hover:border-primary/50 transition-all hover:shadow-lg flex flex-col items-center gap-4 text-center">
          <div className="p-4 bg-bg rounded-full text-primary group-hover:scale-110 transition-transform">
            <Book className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text">Browse Library</h3>
            <p className="text-sm text-secondary mt-1">Classics and public domain works.</p>
          </div>
        </Link>
      </div>
    </div>
  );
};
