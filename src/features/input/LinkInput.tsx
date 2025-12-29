import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { Link as LinkIcon, AlertTriangle, Loader2, ArrowRight } from 'lucide-react';

export const LinkInput: React.FC = () => {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setText = useStore((state) => state.setText);
  const navigate = useNavigate();

  const handleFetch = async () => {
    if (!url.trim()) return;
    setIsLoading(true);
    setError(null);

    try {
      // Note: This will likely fail for many sites due to CORS.
      // In a real production app, we'd use a server-side proxy.
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch URL');

      const html = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');

      // Simple extraction logic (can be improved with libraries like readability)
      const content = doc.body.innerText;
      // This is very naive, but sufficient for MVP demonstration or simple pages.
      // A better approach would be to use Mozilla's Readability.js if we added it.

      if (!content || content.length < 100) {
        throw new Error('Could not extract meaningful content.');
      }

      setText(content, doc.title || 'Web Article');
      navigate('/read');
    } catch (err) {
      console.error('Fetch Error:', err);
      setError('Could not load this URL directly due to browser security (CORS) or site blocking. Please copy and paste the text instead.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-text">Read from Link</h2>
        <p className="text-secondary">Enter a URL to extract and read its content.</p>
      </div>

      <div className="bg-surface p-8 rounded-xl shadow-sm space-y-6">
        <div className="relative">
          <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary w-5 h-5" />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/novel/chapter-1"
            className="w-full bg-bg border border-secondary/30 rounded-lg pl-12 pr-4 py-3 text-lg focus:outline-none focus:border-primary transition-colors"
            onKeyDown={(e) => e.key === 'Enter' && handleFetch()}
          />
        </div>

        <button
          onClick={handleFetch}
          disabled={!url.trim() || isLoading}
          className="w-full flex items-center justify-center gap-2 bg-primary text-bg px-6 py-3 rounded-lg font-bold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
          {isLoading ? 'Fetching...' : 'Fetch Content'}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-surface border border-error/20 rounded-lg animate-fade-in space-y-3">
          <div className="flex items-center gap-2 text-error font-medium">
            <AlertTriangle className="w-5 h-5" />
            <p>Unable to load content</p>
          </div>
          <p className="text-secondary text-sm">{error}</p>
          <button
            onClick={() => navigate('/paste')}
            className="text-primary hover:underline text-sm font-medium"
          >
            Go to Paste Text instead &rarr;
          </button>
        </div>
      )}
    </div>
  );
};
