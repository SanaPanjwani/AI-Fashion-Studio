
import React from 'react';
import { Garment } from '../types';

interface GarmentCardProps {
  garment: Garment;
  isSelected: boolean;
  onSelect: (garment: Garment) => void;
}

export const GarmentCard: React.FC<GarmentCardProps> = ({ garment, isSelected, onSelect }) => {
  const selectionClasses = isSelected ? 'ring-4 ring-indigo-500' : 'ring-2 ring-transparent hover:ring-indigo-400';

  return (
    <div
      onClick={() => onSelect(garment)}
      className={`cursor-pointer group relative rounded-lg overflow-hidden transition-all duration-200 ${selectionClasses}`}
    >
      <img
        src={garment.imageUrl}
        alt={garment.prompt}
        className="h-48 w-full object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <p className="text-white text-xs line-clamp-2">{garment.prompt}</p>
      </div>
       {isSelected && (
        <div className="absolute inset-0 bg-indigo-500 bg-opacity-50 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </div>
  );
};
