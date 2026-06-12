import React, { useState } from 'react';
import SinglePage from './templates/SinglePage';
import MultiPage from './templates/MultiPage';

function App() {
  const [template, setTemplate] = useState('single');

  return (
    <div className="w-full">
      <div className="fixed top-20 left-4 z-[100] bg-white p-4 rounded-lg shadow-2xl border-2 border-secondary">
        <h3 className="font-bold mb-2 text-primary">Template Switcher</h3>
        <div className="flex flex-col space-y-2">
          <button 
            onClick={() => setTemplate('single')}
            className={`px-4 py-2 rounded ${template === 'single' ? 'bg-secondary text-white' : 'bg-gray-200 text-primary'}`}
          >
            Single Page
          </button>
          <button 
            onClick={() => setTemplate('multi')}
            className={`px-4 py-2 rounded ${template === 'multi' ? 'bg-secondary text-white' : 'bg-gray-200 text-primary'}`}
          >
            Multi Page
          </button>
        </div>
      </div>

      {template === 'single' ? <SinglePage /> : <MultiPage />}
    </div>
  );
}

export default App;
