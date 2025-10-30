import React, { useState } from 'react';
import { Garment, ImageFile } from '../types';
import { ImageUploader } from './ImageUploader';
import { GarmentCard } from './GarmentCard';
import { virtualTryOn } from '../services/geminiService';
import { Loader } from './Loader';

interface VirtualTryOnProps {
  wardrobe: Garment[];
}

export const VirtualTryOn: React.FC<VirtualTryOnProps> = ({ wardrobe }) => {
  const [personImage, setPersonImage] = useState<ImageFile | null>(null);
  const [selectedGarment, setSelectedGarment] = useState<Garment | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  
  const handleTryOn = async () => {
    if (!personImage) {
      setError('Please upload a photo of a person.');
      return;
    }
    if (!selectedGarment) {
      setError('Please select a garment from your wardrobe.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setResultImage(null);

    try {
        // We need the garment image as a base64 string, not just a URL
        const response = await fetch(selectedGarment.imageUrl);
        const blob = await response.blob();
        
        const garmentImageFile: ImageFile = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(blob);
            reader.onloadend = () => {
                const base64data = reader.result as string;
                resolve({
                    base64: base64data.split(',')[1],
                    mimeType: blob.type,
                    name: selectedGarment.id
                });
            };
            reader.onerror = reject;
        });
        
        const finalImage = await virtualTryOn(personImage, garmentImageFile);
        setResultImage(finalImage);

    } catch (err) {
      setError('Failed to perform virtual try-on. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6 bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800">Step 1: Upload Your Photo</h3>
            <ImageUploader id="person-uploader" title="Upload a full-body photo" onImageUpload={setPersonImage} />
        </div>
        <div className="lg:col-span-2 space-y-6 bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800">Step 2: Select a Garment</h3>
            {wardrobe.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-64 overflow-y-auto p-2 bg-gray-50 rounded">
                    {wardrobe.map(g => (
                        <GarmentCard key={g.id} garment={g} isSelected={selectedGarment?.id === g.id} onSelect={setSelectedGarment} />
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 text-center py-10">Your virtual wardrobe is empty. Go to the "Create Design" tab to add items.</p>
            )}
        </div>
      </div>
      
      <div className="text-center">
        <button
          onClick={handleTryOn}
          disabled={isLoading || !personImage || !selectedGarment}
          className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 transition-colors text-lg"
        >
          ✨ Virtually Try It On!
        </button>
        {error && <p className="text-red-500 text-sm mt-4">{error}</p>}
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md min-h-[400px] flex items-center justify-center">
        {isLoading ? (
          <Loader text="Applying the new look..." />
        ) : resultImage ? (
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Your New Look!</h3>
            <img src={resultImage} alt="Virtual try-on result" className="rounded-lg object-contain max-h-[70vh] mx-auto shadow-lg" />
          </div>
        ) : (
          <div className="text-center text-gray-500">
            <p className="font-medium">The final result will be displayed here.</p>
          </div>
        )}
      </div>

    </div>
  );
};