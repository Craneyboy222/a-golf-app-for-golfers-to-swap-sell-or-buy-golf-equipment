import React from 'react';

interface StepperProps {
  steps: Array<{ title: string; description?: string }>; 
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={index} className="relative flex-1">
            <div className="flex items-center">
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${index <= currentStep ? 'bg-indigo-600' : 'bg-gray-300'}`}> 
                <span className={index <= currentStep ? 'text-white' : 'text-gray-500'}>{index + 1}</span>
              </div>
              {index !== steps.length - 1 && (
                <div className="flex-1 border-t-2 transition duration-500 ease-in-out border-gray-300"></div>
              )}
            </div>
            <div className="mt-2 ml-2 text-sm text-gray-500">
              {step.title}
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;