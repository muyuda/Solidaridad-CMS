import React, { useState } from 'react';
import type { ELearning, Material, QuizQuestion, MaterialType } from '../types';
import { ChevronLeftIcon, PlusIcon, DeleteIcon, EditIcon, YoutubeIcon, VideoIcon, PdfIcon, TextIcon } from '../components/icons/Icons';

interface ELearningDetailPageProps {
  item: ELearning;
  onBack: () => void;
}

const MaterialIcon: React.FC<{ type: MaterialType }> = ({ type }) => {
    switch (type) {
        case 'youtube': return <YoutubeIcon className="w-5 h-5 text-red-600" />;
        case 'video': return <VideoIcon className="w-5 h-5 text-blue-600" />;
        case 'pdf': return <PdfIcon className="w-5 h--5 text-purple-600" />;
        case 'text': return <TextIcon className="w-5 h-5 text-gray-600" />;
        default: return null;
    }
};

const ELearningDetailPage: React.FC<ELearningDetailPageProps> = ({ item, onBack }) => {
  const [activeTab, setActiveTab] = useState<'materials' | 'quiz'>('materials');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">{item.title}</h2>
            <p className="text-sm text-gray-500">{item.category} | {item.level} | {item.duration}</p>
        </div>
        <button onClick={onBack} className="flex items-center gap-2 bg-white text-gray-800 font-semibold px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors border shadow-sm">
          <ChevronLeftIcon className="w-5 h-5" />
          <span>Back to List</span>
        </button>
      </div>

      {/* Course Summary */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Course Summary</h3>
        <p className="text-gray-600">{item.description}</p>
      </div>

      {/* Tabs */}
      <div>
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button onClick={() => setActiveTab('materials')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'materials' ? 'border-primary text-yellow-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Materials ({item.materials.length})
            </button>
            <button onClick={() => setActiveTab('quiz')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'quiz' ? 'border-primary text-yellow-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Quiz ({item.quiz.length} Questions)
            </button>
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        {activeTab === 'materials' ? (
          <div>
             <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Course Materials</h3>
               <button className="flex items-center gap-2 bg-primary text-secondary text-sm font-semibold px-3 py-2 rounded-lg hover:bg-yellow-400 transition-colors">
                  <PlusIcon className="w-4 h-4" />
                  <span>Add Material</span>
              </button>
            </div>
            <div className="space-y-3">
              {item.materials.map(material => (
                <div key={material.id} className="p-3 border rounded-lg flex items-center justify-between hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <MaterialIcon type={material.type} />
                    <div>
                      <p className="font-semibold text-gray-700">{material.title}</p>
                      <p className="text-xs text-gray-500 break-all">{material.content}</p>
                    </div>
                  </div>
                   <div className="flex items-center gap-2">
                      <button className="p-1 text-gray-400 hover:text-yellow-600"><EditIcon className="w-4 h-4" /></button>
                      <button className="p-1 text-gray-400 hover:text-red-600"><DeleteIcon className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Quiz Questions</h3>
               <button className="flex items-center gap-2 bg-primary text-secondary text-sm font-semibold px-3 py-2 rounded-lg hover:bg-yellow-400 transition-colors">
                  <PlusIcon className="w-4 h-4" />
                  <span>Add Question</span>
              </button>
            </div>
            <div className="space-y-4">
                {item.quiz.map(q => (
                    <div key={q.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start">
                           <div>
                                <p className="text-sm font-semibold text-gray-500">[{q.type.replace('-', ' ')}] - {q.points} Pts</p>
                                <p className="mt-1 text-gray-800">{q.question}</p>
                           </div>
                           <div className="flex items-center gap-2">
                              <button className="p-1 text-gray-400 hover:text-yellow-600"><EditIcon className="w-4 h-4" /></button>
                              <button className="p-1 text-gray-400 hover:text-red-600"><DeleteIcon className="w-4 h-4" /></button>
                          </div>
                        </div>
                        {q.options && (
                            <div className="mt-3 space-y-2">
                                {q.options.map(opt => (
                                    <div key={opt} className={`text-sm p-2 rounded-md ${
                                        Array.isArray(q.answer) ? (q.answer.includes(opt) ? 'bg-green-100 text-green-800' : 'bg-gray-100') : (q.answer === opt ? 'bg-green-100 text-green-800' : 'bg-gray-100')
                                    }`}>
                                        {opt}
                                    </div>
                                ))}
                            </div>
                        )}
                         {q.type === 'descriptive' && (
                             <div className="mt-3 text-sm p-2 rounded-md bg-green-50 text-green-700 italic">
                                <strong>Correct Answer:</strong> {q.answer}
                             </div>
                         )}
                    </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ELearningDetailPage;
