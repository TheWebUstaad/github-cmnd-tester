import { useState, useEffect } from 'react';
import { exercises } from '../../lessons/exercises';
import { Exercise, ExerciseProgress } from '../../types';
import { useRepoStore } from '../../stores/repoStore';

export function LessonPanel() {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [progress, setProgress] = useState<Map<string, ExerciseProgress>>(new Map());
  const [currentStep, setCurrentStep] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const { activeRepo } = useRepoStore();

  useEffect(() => {
    // Load progress from localStorage
    const savedProgress = localStorage.getItem('exercise-progress');
    if (savedProgress) {
      const parsed = JSON.parse(savedProgress);
      setProgress(new Map(Object.entries(parsed)));
    }
  }, []);

  useEffect(() => {
    // Save progress to localStorage
    const progressObj = Object.fromEntries(progress);
    localStorage.setItem('exercise-progress', JSON.stringify(progressObj));
  }, [progress]);

  useEffect(() => {
    // Check if current step is completed
    if (selectedExercise && activeRepo) {
      const step = selectedExercise.steps[currentStep];
      if (step?.validation && step.validation(activeRepo)) {
        const exerciseProgress = progress.get(selectedExercise.id) || {
          exerciseId: selectedExercise.id,
          currentStep: 0,
          completed: false,
          completedSteps: []
        };

        if (!exerciseProgress.completedSteps.includes(currentStep)) {
          exerciseProgress.completedSteps.push(currentStep);
          
          if (currentStep === selectedExercise.steps.length - 1) {
            exerciseProgress.completed = true;
          }

          const newProgress = new Map(progress);
          newProgress.set(selectedExercise.id, exerciseProgress);
          setProgress(newProgress);
        }
      }
    }
  }, [activeRepo, selectedExercise, currentStep, progress]);

  const handleSelectExercise = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    const exerciseProgress = progress.get(exercise.id);
    setCurrentStep(exerciseProgress?.currentStep || 0);
    setShowHint(false);
  };

  const handleNextStep = () => {
    if (selectedExercise && currentStep < selectedExercise.steps.length - 1) {
      const newStep = currentStep + 1;
      setCurrentStep(newStep);
      setShowHint(false);

      const exerciseProgress = progress.get(selectedExercise.id);
      if (exerciseProgress) {
        exerciseProgress.currentStep = newStep;
        const newProgress = new Map(progress);
        newProgress.set(selectedExercise.id, exerciseProgress);
        setProgress(newProgress);
      }
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setShowHint(false);
    }
  };

  const isStepCompleted = (exerciseId: string, stepIndex: number): boolean => {
    const exerciseProgress = progress.get(exerciseId);
    return exerciseProgress?.completedSteps.includes(stepIndex) || false;
  };

  const isExerciseCompleted = (exerciseId: string): boolean => {
    const exerciseProgress = progress.get(exerciseId);
    return exerciseProgress?.completed || false;
  };

  if (!selectedExercise) {
    return (
      <div className="h-full bg-gray-900 p-4 overflow-y-auto">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          📚 Practice Exercises
        </h2>
        <p className="text-gray-400 mb-6">
          Choose an exercise to start learning Git commands
        </p>

        <div className="space-y-3">
          {exercises.map((exercise, index) => {
            const completed = isExerciseCompleted(exercise.id);
            const exerciseProgress = progress.get(exercise.id);
            const completedSteps = exerciseProgress?.completedSteps.length || 0;

            return (
              <button
                key={exercise.id}
                onClick={() => handleSelectExercise(exercise)}
                className="w-full text-left bg-gray-800 hover:bg-gray-750 rounded-lg p-4 transition-colors border border-gray-700 hover:border-blue-500"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-gray-500 font-mono text-sm">#{index + 1}</span>
                      <h3 className="text-white font-semibold">{exercise.title}</h3>
                      {completed && <span className="text-green-400">✓</span>}
                    </div>
                    <p className="text-gray-400 text-sm">{exercise.description}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full transition-all"
                          style={{
                            width: `${(completedSteps / exercise.steps.length) * 100}%`
                          }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">
                        {completedSteps}/{exercise.steps.length}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const currentStepData = selectedExercise.steps[currentStep];
  const isCurrentStepCompleted = isStepCompleted(selectedExercise.id, currentStep);

  return (
    <div className="h-full bg-gray-900 flex flex-col">
      {/* Exercise Header */}
      <div className="bg-gray-800 p-4 border-b border-gray-700">
        <button
          onClick={() => setSelectedExercise(null)}
          className="text-blue-400 hover:text-blue-300 text-sm mb-2"
        >
          ← Back to exercises
        </button>
        <h2 className="text-xl font-bold text-white">{selectedExercise.title}</h2>
        <p className="text-gray-400 text-sm mt-1">{selectedExercise.description}</p>
        <div className="mt-3 flex items-center gap-2">
          <div className="flex-1 bg-gray-700 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{
                width: `${((currentStep + (isCurrentStepCompleted ? 1 : 0)) / selectedExercise.steps.length) * 100}%`
              }}
            ></div>
          </div>
          <span className="text-xs text-gray-400">
            Step {currentStep + 1}/{selectedExercise.steps.length}
          </span>
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="bg-gray-800 rounded-lg p-6 mb-4">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">
              Step {currentStep + 1}
            </h3>
            {isCurrentStepCompleted && (
              <span className="text-green-400 flex items-center gap-1">
                <span>✓</span> Completed
              </span>
            )}
          </div>

          <p className="text-gray-300 mb-4">{currentStepData.instruction}</p>

          {currentStepData.expectedCommand && (
            <div className="bg-gray-900 rounded p-3 mb-4">
              <div className="text-xs text-gray-500 mb-1">Expected command:</div>
              <code className="text-green-400 font-mono text-sm">
                {currentStepData.expectedCommand}
              </code>
            </div>
          )}

          {currentStepData.hint && (
            <div>
              <button
                onClick={() => setShowHint(!showHint)}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                {showHint ? '🙈 Hide hint' : '💡 Show hint'}
              </button>
              {showHint && (
                <div className="mt-2 bg-blue-900/30 border border-blue-700 rounded p-3">
                  <p className="text-blue-300 text-sm">{currentStepData.hint}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Step Navigation */}
        <div className="flex gap-3">
          <button
            onClick={handlePrevStep}
            disabled={currentStep === 0}
            className="flex-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>
          <button
            onClick={handleNextStep}
            disabled={currentStep === selectedExercise.steps.length - 1}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next →
          </button>
        </div>

        {isExerciseCompleted(selectedExercise.id) && (
          <div className="mt-6 bg-green-900/30 border border-green-700 rounded-lg p-4">
            <p className="text-green-400 font-semibold">🎉 Exercise Completed!</p>
            <p className="text-green-300 text-sm mt-1">
              Great job! You've completed all steps in this exercise.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

