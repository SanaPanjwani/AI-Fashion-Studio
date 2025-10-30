
import React, { useState } from 'react';
import { predictTrends } from '../services/geminiService';
import { Loader } from './Loader';

// A simple markdown renderer
const SimpleMarkdown: React.FC<{ text: string }> = ({ text }) => {
    const lines = text.split('\n');
    return (
        <div className="prose prose-indigo max-w-none">
            {lines.map((line, index) => {
                if (line.startsWith('### ')) {
                    return <h3 key={index} className="font-bold text-lg mt-4 mb-2">{line.substring(4)}</h3>;
                }
                if (line.startsWith('## ')) {
                    return <h2 key={index} className="font-bold text-xl mt-6 mb-3">{line.substring(3)}</h2>;
                }
                if (line.startsWith('# ')) {
                    return <h1 key={index} className="font-bold text-2xl mt-8 mb-4">{line.substring(2)}</h1>;
                }
                if (line.startsWith('* ')) {
                    return <li key={index} className="ml-4 list-disc">{line.substring(2)}</li>;
                }
                if(line.trim() === ''){
                    return <br key={index}/>
                }
                return <p key={index}>{line}</p>;
            })}
        </div>
    );
};

export const TrendPredictor: React.FC = () => {
  const [question, setQuestion] = useState('What are the top 5 fashion trends for the upcoming season?');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answer, setAnswer] = useState<string | null>(null);

  const handlePredict = async () => {
    if (!question.trim()) {
      setError('Please enter a question.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnswer(null);

    try {
      const result = await predictTrends(question);
      setAnswer(result);
    } catch (err) {
      setError('Failed to get trend prediction. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Fashion Trend Forecaster</h2>
        <p className="text-gray-600 mb-6">Ask our AI fashion expert about current or future trends.</p>
        
        <div className="space-y-4">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g., Are skinny jeans coming back?"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
            rows={3}
            disabled={isLoading}
          />
          <button
            onClick={handlePredict}
            disabled={isLoading}
            className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 transition-colors"
          >
            {isLoading ? 'Analyzing trends...' : 'Get Prediction'}
          </button>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md min-h-[200px] flex items-center justify-center">
        {isLoading ? (
          <Loader text="Consulting the crystal ball..." />
        ) : answer ? (
          <SimpleMarkdown text={answer} />
        ) : (
          <div className="text-center text-gray-500">
            <p className="font-medium">The AI's trend analysis will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};
