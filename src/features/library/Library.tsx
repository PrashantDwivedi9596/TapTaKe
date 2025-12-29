import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { novels } from '../../data/novels';
import { BookOpen, ChevronRight } from 'lucide-react';

export const Library: React.FC = () => {
  const setText = useStore((state) => state.setText);
  const navigate = useNavigate();

  const handleSelectNovel = (novelId: string) => {
    const novel = novels.find((n) => n.id === novelId);
    if (novel && novel.chapters.length > 0) {
      // For MVP, just load the first chapter
      setText(novel.chapters[0].content, `${novel.title} - ${novel.chapters[0].title}`);
      navigate('/read');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-text">Library</h2>
          <p className="text-secondary mt-1">Select a classic to start typing.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {novels.map((novel) => (
          <div
            key={novel.id}
            onClick={() => handleSelectNovel(novel.id)}
            className="group relative bg-surface rounded-xl overflow-hidden border border-transparent hover:border-primary/50 transition-all hover:shadow-lg cursor-pointer flex flex-col h-full"
          >
            <div
              className="h-48 w-full flex items-center justify-center transition-colors"
              style={{ backgroundColor: novel.coverColor }}
            >
              <BookOpen className="w-16 h-16 text-white/80 group-hover:scale-110 transition-transform" />
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-text mb-1 group-hover:text-primary transition-colors">
                {novel.title}
              </h3>
              <p className="text-secondary text-sm mb-4">{novel.author}</p>

              <div className="mt-auto flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                Start Reading <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
