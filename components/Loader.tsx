
import React from 'react';

interface LoaderProps {
  text?: string;
}

export const Loader: React.FC<LoaderProps> = ({ text = "Working its magic..." }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-8 bg-white/50 rounded-lg">
      <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      <p className="text-gray-600 font-medium">{text}</p>
    </div>
  );
};
