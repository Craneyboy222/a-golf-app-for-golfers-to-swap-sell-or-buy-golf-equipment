import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: Array<{ component: React.ReactNode; title: string; }>;
  onComplete: () => void;
}

const Wizard: React.FC<WizardProps> = ({ steps, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div>
      <Stepper steps={steps.map(step => ({ title: step.title }))} currentStep={currentStep} />
      <div>{steps[currentStep].component}</div>
      <div className="flex justify-between mt-4">
        <button onClick={prevStep} disabled={currentStep === 0} className="btn btn-secondary">
          Previous
        </button>
        <button onClick={nextStep} className="btn btn-primary">
          {currentStep === steps.length - 1 ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default Wizard;