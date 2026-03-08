import React from 'react';

const TaskProgressIndicator = ({ currentStep, totalSteps }) => {
  return (
    <div className="flex items-center justify-between w-full max-w-3xl mx-auto mb-8">
      {[...Array(totalSteps)].map((_, idx) => (
        <React.Fragment key={idx}>
          {idx > 0 && (
            <div 
              className={`flex-grow h-1 mx-2 rounded-full transition-all duration-300 ${
                idx <= currentStep ? 'bg-gradient-to-r from-cyan-500 to-emerald-500' : 'bg-gray-300 dark:bg-gray-600'
              }`}
            ></div>
          )}
          <div 
            className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-all duration-300 ${
              idx <= currentStep 
              ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-white shadow-md' 
              : 'bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
            }`}
          >
            {idx + 1}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

export default TaskProgressIndicator;