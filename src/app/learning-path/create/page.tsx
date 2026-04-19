'use client';

import { useState } from 'react';
import { learningPathData } from '@/lib/mock-data';
import WizardHeader from '@/components/learning-path/WizardHeader';
import OverviewStep from '@/components/learning-path/OverviewStep';
import AddContentStep from '@/components/learning-path/AddContentStep';
import AssignLearnersStep from '@/components/learning-path/AssignLearnersStep';
import CompletionStep from '@/components/learning-path/CompletionStep';

interface ContentItem {
  id: string;
  title: string;
  description: string;
  status: string;
  chapters: string;
  date: string;
  color: string;
}

interface Stage {
  id: string;
  name: string;
  items: ContentItem[];
}

export default function LearningPathCreatePage() {
  const d = learningPathData;
  const [currentStep, setCurrentStep] = useState(1);
  const [stages, setStages] = useState<Stage[]>(d.contentStages as Stage[]);
  const [step3SubStep, setStep3SubStep] = useState<'select' | 'time'>('select');
  const [selectedLearnerCount, setSelectedLearnerCount] = useState(0);

  const stepInfo = d.steps[currentStep - 1];

  const handleContinue = () => {
    if (currentStep === 3 && step3SubStep === 'select') {
      setStep3SubStep('time');
      return;
    }
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
      if (currentStep + 1 !== 3) setStep3SubStep('select');
    }
  };

  const handleBack = () => {
    if (currentStep === 3 && step3SubStep === 'time') {
      setStep3SubStep('select');
      return;
    }
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const continueLabel = currentStep === 4 ? 'Create' : 'Continue';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-bg-secondary)',
      }}
    >
      <WizardHeader
        stepNumber={stepInfo.number}
        stepTitle={stepInfo.title}
        nextLabel={stepInfo.next}
        onContinue={handleContinue}
        onBack={handleBack}
        showBack={currentStep > 1}
        continueLabel={continueLabel}
      />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {currentStep === 1 && (
          <OverviewStep
            thumbnailColor={d.overview.thumbnailColor}
            fields={d.overview.fields}
          />
        )}

        {currentStep === 2 && (
          <AddContentStep stages={stages} onStagesChange={setStages} />
        )}

        {currentStep === 3 && (
          <AssignLearnersStep
            learners={d.learners}
            subStep={step3SubStep}
            onSelectedCountChange={setSelectedLearnerCount}
          />
        )}

        {currentStep === 4 && (
          <CompletionStep
            cards={d.completionCards}
            certificateFields={d.certificateFields}
          />
        )}
      </div>
    </div>
  );
}
