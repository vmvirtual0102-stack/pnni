import React from 'react';
import { ArrowLeft } from 'lucide-react';

const StepBar = ({ current, total }) => {
  return (
    <div className="flex items-center gap-2 mt-2">
      {Array.from({ length: total }).map((_, i) => {
        const idx = i + 1;
        const isDone = idx < current;
        const isCurrent = idx === current;
        const base = 'h-1.5 flex-1 rounded-full';
        const cls = isDone
          ? 'bg-panini-yellow'
          : isCurrent
          ? 'bg-panini-yellow/70'
          : 'bg-black/10';
        return <div key={idx} className={`${base} ${cls}`} />;
      })}
    </div>
  );
};

const CheckoutHeader = ({ title, currentStep, totalSteps = 3, backTo = '/' }) => {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        <a href={backTo} className="inline-flex items-center justify-center w-9 h-9 rounded-full border-2 border-black bg-white hover:bg-gray-50">
          <ArrowLeft size={18} />
        </a>
        <div>
          <div className="font-display text-2xl sm:text-3xl">{title}</div>
          <div className="font-mono text-xs text-gray-600">Etapa {currentStep} de {totalSteps}</div>
        </div>
      </div>
      <StepBar current={currentStep} total={totalSteps} />
    </div>
  );
};

export default CheckoutHeader;
