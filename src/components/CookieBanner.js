import React, { useState } from 'react';
import { X } from 'lucide-react';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 bg-white text-black p-4 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-start justify-between gap-4">
        <div className="flex-1 text-sm">
          <p>
            Netflix and third parties use{' '}
            <span className="font-semibold">cookies and similar technologies</span>{' '}
            on this website to collect information about your browsing activities, which we use to analyse your use of the website, personalise our services and customise our online advertisements. You can accept, reject, or personalise your choices by selecting 'Learn more'. Netflix supports the Digital Advertising Alliance Principles.
          </p>
          <div className="flex gap-2 mt-3">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors">
              Learn more
            </button>
            <button className="bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 rounded text-sm font-medium transition-colors">
              Accept
            </button>
            <button className="bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 rounded text-sm font-medium transition-colors">
              Reject
            </button>
          </div>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-500 hover:text-gray-700 p-1"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;