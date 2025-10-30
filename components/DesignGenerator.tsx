
import React, { useState } from 'react';
import { generateClothingImage } from '../services/geminiService';
import { Loader } from './Loader';
import { Garment } from '../types';

interface DesignGeneratorProps {
  addToWardrobe: (garment: Garment) => void;
}

export const DesignGenerator: React.FC<DesignGeneratorProps> = ({ addToWardrobe }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedGarment, setGeneratedGarment] = useState<Garment | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a description for the clothing.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedGarment(null);

    try {
      const imageUrl = await generateClothingImage(prompt);
      const newGarment = {
        id: new Date().toISOString(),
        prompt,
        imageUrl,
      };
      setGeneratedGarment(newGarment);
    } catch (err) {
      setError('Failed to generate design. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToWardrobe = () => {
    if (generatedGarment) {
      addToWardrobe(generatedGarment);
    }
  };
  
  const examplePrompts = [
    "A vintage-inspired floral midi dress with puff sleeves",
    "A minimalist linen blazer in a neutral beige color",
    "High-waisted wide-leg jeans with a distressed hem",
    "A futuristic metallic bomber jacket",
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Create a New Design</h2>
        <p className="text-gray-600 mb-6">Describe the clothing item you want to create. Be as specific or as creative as you like!</p>
        
        <div className="space-y-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., an elegant blue silk evening gown with silver embroidery"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out h-28"
            rows={4}
            disabled={isLoading}
          />
          <div className="flex flex-wrap gap-2">
            {examplePrompts.map(p => (
              <button key={p} onClick={() => setPrompt(p)} disabled={isLoading} className="text-xs bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-full px-3 py-1 transition-colors">
                {p}
              </button>
            ))}
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 transition-colors flex items-center justify-center"
          >
            {isLoading ? 'Generating...' : 'Generate Design'}
          </button>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md h-full flex flex-col items-center justify-center min-h-[400px]">
        {isLoading ? (
          <Loader text="Generating your masterpiece..." />
        ) : generatedGarment ? (
          <div className="w-full text-center">
            <img 
              src={generatedGarment.imageUrl} 
              alt={generatedGarment.prompt} 
              className="rounded-lg object-contain h-96 w-full mb-4 shadow-sm"
            />
            <p className="text-sm text-gray-600 italic mb-4">"{generatedGarment.prompt}"</p>
            <button
              onClick={handleAddToWardrobe}
              className="bg-green-600 text-white font-bold py-2 px-6 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
            >
              Add to Virtual Wardrobe
            </button>
          </div>
        ) : (
          <div className="text-center text-gray-500">
             <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="mt-4 font-medium">Your generated design will appear here.</p>
            <p className="text-sm">Let your creativity flow!</p>
          </div>
        )}
      </div>
    </div>
  );
};
