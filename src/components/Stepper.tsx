import React, { useState, Children, useRef, useLayoutEffect} from 'react';
import type { HTMLAttributes, ReactNode} from 'react'
// Corrected import to use the framer-motion package
import { motion, AnimatePresence } from 'framer-motion';
import type {Variants} from 'framer-motion'

// --- Interface for StepperProps ---
interface StepperProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  initialStep?: number;
  onStepChange?: (step: number) => void; 
  // --- ADDED THIS PROP ---
  // This prop is a function that returns true (if valid) or false (if invalid)
  onBeforeNext?: (step: number) => boolean | Promise<boolean>;
  onFinalStepCompleted?: () => void;
  stepCircleContainerClassName?: string;
  stepContainerClassName?: string;
  contentClassName?: string;
  footerClassName?: string;
  backButtonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  nextButtonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  backButtonText?: string;
  nextButtonText?: string;
  disableStepIndicators?: boolean;
  renderStepIndicator?: (props: {
    step: number;
    currentStep: number;
    onStepClick: (clicked: number) => void;
  }) => ReactNode;
}

// --- Stepper Component ---
export default function Stepper({
  children,
  initialStep = 1,
  onStepChange = () => {},
  onBeforeNext, // <-- Get the new prop
  onFinalStepCompleted = () => {},
  stepCircleContainerClassName = '',
  stepContainerClassName = '',
  contentClassName = '',
  footerClassName = '',
  backButtonProps = {},
  nextButtonProps = {},
  backButtonText = 'Back',
  nextButtonText = 'Continue',
  disableStepIndicators = false,
  renderStepIndicator,
  ...rest
}: StepperProps) {
  const [currentStep, setCurrentStep] = useState<number>(initialStep);
  const [direction, setDirection] = useState<number>(0);
  // --- ADDED THIS STATE ---
  const [isSubmitting, setIsSubmitting] = useState(false);
  const stepsArray = Children.toArray(children);
  const totalSteps = stepsArray.length;
  const isCompleted = currentStep > totalSteps;
  const isLastStep = currentStep === totalSteps;

  const updateStep = (newStep: number) => {
    setCurrentStep(newStep);
    if (newStep > totalSteps) {
      onFinalStepCompleted();
    } else {
      onStepChange(newStep);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setDirection(-1);
      updateStep(currentStep - 1);
    }
  };

  // --- UPDATED THIS FUNCTION ---
  const handleNext = async () => {
    if (isLastStep || isSubmitting) return; // Prevent double-click
    setIsSubmitting(true);
    let canProceed = true;
    if (onBeforeNext) {
      canProceed = await onBeforeNext(currentStep); // Run validation
    }
    if (canProceed) {
      setDirection(1);
      updateStep(currentStep + 1);
    }
    setIsSubmitting(false);
  };

  // --- UPDATED THIS FUNCTION ---
  const handleComplete = async () => {
    if (isSubmitting) return; // Prevent double-click
    setIsSubmitting(true);
    let canProceed = true;
    if (onBeforeNext) {
      canProceed = await onBeforeNext(currentStep); // Check final step
    }
    if (canProceed) {
      setDirection(1);
      updateStep(totalSteps + 1);
    }
    setIsSubmitting(false);
  };

  return (
    <div
      className="flex min-h-full flex-1 flex-col items-center justify-center"
      {...rest}
    >
      <div
        className={`mx-auto w-full max-w-xl rounded-2xl border border-[#3D5A80] bg-white shadow-2xl ${stepCircleContainerClassName}`}
      >
        <div className={`${stepContainerClassName} flex w-full items-center p-6 sm:p-8`}>
          {stepsArray.map((_, index) => {
            const stepNumber = index + 1;
            const isNotLastStep = index < totalSteps - 1;
            return (
              <React.Fragment key={stepNumber}>
                {renderStepIndicator ? (
                  renderStepIndicator({
                    step: stepNumber,
                    currentStep,
                    onStepClick: clicked => {
                      setDirection(clicked > currentStep ? 1 : -1);
                      updateStep(clicked);
                    }
                  })
                ) : (
                  <StepIndicator
                    step={stepNumber}
                    disableStepIndicators={disableStepIndicators}
                    currentStep={currentStep}
                    onClickStep={clicked => {
                      setDirection(clicked > currentStep ? 1 : -1);
                      updateStep(clicked);
                    }}
                  />
                )}
                {isNotLastStep && <StepConnector isComplete={currentStep > stepNumber} />}
              </React.Fragment>
            );
          })}
        </div>

        <StepContentWrapper
          isCompleted={isCompleted}
          currentStep={currentStep}
          direction={direction}
          className={`space-y-2 px-6 sm:px-8 ${contentClassName}`}
        >
          {stepsArray[currentStep - 1]}
        </StepContentWrapper>

        {!isCompleted && (
          <div className={`px-6 pb-6 sm:px-8 sm:pb-8 ${footerClassName}`}>
            <div className={`mt-6 flex ${currentStep !== 1 ? 'justify-between' : 'justify-end'}`}>
              {currentStep !== 1 && (
                <button
                  onClick={handleBack}
                  className={`duration-350 rounded px-3 py-2 text-sm font-medium transition ${
                    currentStep === 1
                      ? 'pointer-events-none opacity-50 text-neutral-400'
                      : 'text-neutral-500 hover:text-neutral-800'
                  }`}
                  {...backButtonProps}
                >
                  {backButtonText}
                </button>
              )}
              {/* --- UPDATED THIS BUTTON --- */}
              <button
                onClick={isLastStep ? handleComplete : handleNext}
                disabled={isSubmitting} // Disable when checking
                className="duration-350 flex min-w-[100px] items-center justify-center rounded-full bg-[#EE6C4D] py-2 px-5 text-sm font-medium tracking-tight text-white transition hover:opacity-90 active:opacity-80 disabled:opacity-50"
                {...nextButtonProps}
              >
                {/* Show loading text */}
                {isSubmitting ? "Checking..." : (isLastStep ? 'Complete' : nextButtonText)}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// --- StepContentWrapper (Handles animation) ---
interface StepContentWrapperProps {
  isCompleted: boolean;
  currentStep: number;
  direction: number;
  children: ReactNode;
  className?: string;
}

function StepContentWrapper({
  isCompleted,
  currentStep,
  direction,
  children,
  className = ''
}: StepContentWrapperProps) {
  const [parentHeight, setParentHeight] = useState<number>(0);

  return (
    <motion.div
      style={{ position: 'relative', overflow: 'hidden' }}
      animate={{ height: isCompleted ? 0 : parentHeight }}
      transition={{ type: 'spring', duration: 0.4 }}
      className={className}
    >
      <AnimatePresence initial={false} mode="sync" custom={direction}>
        {!isCompleted && (
          <SlideTransition key={currentStep} direction={direction} onHeightReady={h => setParentHeight(h)}>
            {children}
          </SlideTransition>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// --- SlideTransition (Handles animation logic) ---
interface SlideTransitionProps {
  children: ReactNode;
  direction: number;
  onHeightReady: (height: number) => void;
}

function SlideTransition({ children, direction, onHeightReady }: SlideTransitionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (containerRef.current) {
      onHeightReady(containerRef.current.offsetHeight);
    }
  }, [children, onHeightReady]);

  return (
    <motion.div
      ref={containerRef}
      custom={direction}
      variants={stepVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.4, type: 'spring', bounce: 0 }}
      style={{ position: 'absolute', left: 0, right: 0, top: 0 }}
    >
      {children}
    </motion.div>
  );
}

const stepVariants: Variants = {
  enter: (dir: number) => ({
    x: dir >= 0 ? '100%' : '-100%',
    opacity: 0
  }),
  center: {
    x: '0%',
    opacity: 1
  },
  exit: (dir: number) => ({
    x: dir >= 0 ? '-100%' : '100%',
    opacity: 0
  })
};

// --- Step Component (The wrapper for your step content) ---
interface StepProps {
  children: ReactNode;
}

export function Step({ children }: StepProps) {
  return <div>{children}</div>;
}

// --- StepIndicator (The circles) ---
interface StepIndicatorProps {
  step: number;
  currentStep: number;
  onClickStep: (clicked: number) => void;
  disableStepIndicators?: boolean;
}

function StepIndicator({ step, currentStep, onClickStep, disableStepIndicators = false }: StepIndicatorProps) {
  const status = currentStep === step ? 'active' : currentStep < step ? 'inactive' : 'complete';

  const handleClick = () => {
    // We only allow clicking to go *back*
    if (step < currentStep && !disableStepIndicators) {
      onClickStep(step);
    }
  };

  return (
    <motion.div
      onClick={handleClick}
      className={`relative ${step < currentStep ? 'cursor-pointer' : ''} outline-none focus:outline-none`}
      animate={status}
      initial={false}
    >
      <motion.div
        variants={{
          inactive: { scale: 1, backgroundColor: '#FFFFFF', color: '#98C1D9', borderColor: '#98C1D9' },
          active: { scale: 1.1, backgroundColor: '#3D5A80', color: '#FFFFFF', borderColor: '#3D5A80' },
          complete: { scale: 1, backgroundColor: '#3D5A80', color: '#FFFFFF', borderColor: '#3D5A80' }
        }}
        transition={{ duration: 0.3 }}
        className="flex h-8 w-8 items-center justify-center rounded-full border-2 font-semibold"
      >
        {status === 'complete' ? (
          <CheckIcon className="h-4 w-4 text-white" />
        ) : (
          <span className="text-sm">{step}</span>
        )}
      </motion.div>
    </motion.div>
  );
}

// --- StepConnector (The line between circles) ---
interface StepConnectorProps {
  isComplete: boolean;
}

function StepConnector({ isComplete }: StepConnectorProps) {
  const lineVariants: Variants = {
    incomplete: { width: 0, backgroundColor: '#98C1D9' },
    complete: { width: '100%', backgroundColor: '#3D5A80' }
  };

  return (
    <div className="relative mx-2 h-0.5 flex-1 overflow-hidden rounded bg-[#98C1D9]">
      <motion.div
        className="absolute left-0 top-0 h-full"
        variants={lineVariants}
        initial={false}
        animate={isComplete ? 'complete' : 'incomplete'}
        transition={{ duration: 0.4 }}
      />
    </div>
  );
}

// --- CheckIcon (SVG) ---
interface CheckIconProps extends React.SVGProps<SVGSVGElement> {}

function CheckIcon(props: CheckIconProps) {
  return (
    <svg {...props} fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          delay: 0.1,
          type: 'tween',
          ease: 'easeOut',
          duration: 0.3
        }}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

