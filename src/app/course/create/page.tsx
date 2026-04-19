'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ModeSelection from '@/components/course-create/ModeSelection';
import SourceTypeSelection from '@/components/course-create/SourceTypeSelection';
import UploadStep from '@/components/course-create/UploadStep';
import OutlineEditor from '@/components/course-create/OutlineEditor';
import CourseComposer from '@/components/course-create/CourseComposer';
import PublishScreen from '@/components/course-create/PublishScreen';
import PostPublishSuccess from '@/components/course-create/PostPublishSuccess';
import AssignmentTypeSelector from '@/components/course-create/AssignmentTypeSelector';
import DrippedAssignmentTime from '@/components/course-create/DrippedAssignmentTime';
import AssignLearnersStep from '@/components/learning-path/AssignLearnersStep';
import AssignmentTimeStep from '@/components/learning-path/AssignmentTimeStep';
import CompletionStep from '@/components/learning-path/CompletionStep';
import { learningPathData } from '@/lib/mock-data';
import ScratchFlow from '@/components/course-create/v2/ScratchFlow';

export type SourceType = 'structured-book' | 'multi-doc' | 'videos';

export interface UploadedFile {
  id: string;
  name: string;
  size: string;
  type: string;
  instructions: string;
  duration?: string;
}

export interface Topic {
  id: string;
  title: string;
}

export interface LearningObjective {
  id: string;
  text: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  topics: Topic[];
  learningObjectives: LearningObjective[];
  sourceRef: string;
  content: string[];
}

type WizardStep =
  | 'mode' | 'source-type' | 'upload' | 'outline'
  | 'composer' | 'publish' | 'post-publish'
  | 'assign-learners' | 'assignment-type' | 'assignment-time'
  | 'completion' | 'scratch-v2';

export default function CourseCreatePage() {
  const router = useRouter();

  // Wizard state
  const [step, setStep] = useState<WizardStep>('mode');
  const [creationMode, setCreationMode] = useState<'ai' | 'scratch' | null>(null);
  const [sourceType, setSourceType] = useState<SourceType | null>(null);
  const [courseName, setCourseName] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  // Assignment state
  const [assignmentType, setAssignmentType] = useState<'full' | 'dripped' | null>(null);
  const [lessonDates, setLessonDates] = useState<Record<string, { start: Date | null; end: Date | null }>>({});
  const [assignSubStep, setAssignSubStep] = useState<'select' | 'time'>('select');

  // --- Step handlers ---

  const handleModeSelect = (mode: 'ai' | 'scratch') => {
    setCreationMode(mode);
    if (mode === 'ai') {
      setStep('source-type');
    } else {
      // Scratch: route into new V2 guided flow
      setStep('scratch-v2');
    }
  };

  const handleSourceTypeSelect = (type: SourceType) => {
    setSourceType(type);
    setStep('upload');
  };

  const handleUploadComplete = () => {
    const generated = generateLessonsFromFiles(uploadedFiles, sourceType!);
    setLessons(generated);
    setActiveLessonId(generated[0]?.id || null);
    setStep('outline');
  };

  const handleOutlineNext = () => {
    // Ensure active lesson is set before entering composer
    if (!activeLessonId && lessons.length > 0) setActiveLessonId(lessons[0].id);
    setStep('composer');
  };

  const handleBack = () => {
    const backMap: Record<WizardStep, () => void> = {
      'mode': () => {},
      'source-type': () => setStep('mode'),
      'upload': () => setStep('source-type'),
      'outline': () => setStep('upload'),
      'composer': () => setStep(creationMode === 'ai' ? 'outline' : 'mode'),
      'publish': () => setStep('composer'),
      'post-publish': () => setStep('publish'),
      'assign-learners': () => setStep('post-publish'),
      'assignment-type': () => { setAssignSubStep('select'); setStep('assign-learners'); },
      'assignment-time': () => setStep('assignment-type'),
      'completion': () => setStep('assignment-time'),
      'scratch-v2': () => setStep('mode'),
    };
    backMap[step]();
  };

  const handleAssignmentTypeSelect = (type: 'full' | 'dripped') => {
    setAssignmentType(type);
    setStep('assignment-time');
  };

  const handleAssignmentTimeContinue = () => {
    setStep('completion');
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', flexDirection: 'column', background: 'var(--color-bg-secondary)' }}>

      {step === 'mode' && (
        <ModeSelection onSelect={handleModeSelect} />
      )}

      {step === 'scratch-v2' && (
        <ScratchFlow onExit={() => router.push('/')} />
      )}

      {step === 'source-type' && (
        <SourceTypeSelection onSelect={handleSourceTypeSelect} onBack={() => setStep('mode')} />
      )}

      {step === 'upload' && (
        <UploadStep
          sourceType={sourceType!}
          courseName={courseName}
          onCourseNameChange={setCourseName}
          courseDescription={courseDescription}
          onCourseDescriptionChange={setCourseDescription}
          files={uploadedFiles}
          onFilesChange={setUploadedFiles}
          onNext={handleUploadComplete}
          onBack={() => setStep('source-type')}
        />
      )}

      {step === 'outline' && (
        <OutlineEditor
          courseName={courseName}
          onCourseNameChange={setCourseName}
          lessons={lessons}
          onLessonsChange={setLessons}
          sourceType={sourceType!}
          onNext={handleOutlineNext}
          onBack={() => setStep('upload')}
        />
      )}

      {step === 'composer' && (
        <CourseComposer
          courseName={courseName}
          onCourseNameChange={setCourseName}
          lessons={lessons}
          onLessonsChange={setLessons}
          activeLessonId={activeLessonId}
          onActiveLessonChange={setActiveLessonId}
          onPublish={() => setStep('publish')}
          onBack={() => setStep(creationMode === 'ai' ? 'outline' : 'mode')}
        />
      )}

      {step === 'publish' && (
        <PublishScreen
          courseName={courseName}
          onBack={() => setStep('composer')}
          onPublishComplete={() => setStep('post-publish')}
        />
      )}

      {step === 'post-publish' && (
        <PostPublishSuccess
          courseName={courseName}
          onAssignLearners={() => { setAssignSubStep('select'); setStep('assign-learners'); }}
          onCreateAssessment={() => router.push('/quiz/create')}
          onGoToDashboard={() => router.push('/')}
        />
      )}

      {step === 'assign-learners' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Header for assign step */}
          <header style={{
            display: 'flex', alignItems: 'center', height: '56px', padding: '0 var(--space-6)',
            background: 'var(--color-bg-primary)', borderBottom: '2px solid var(--color-primary)', flexShrink: 0,
          }}>
            <button type="button" onClick={handleBack} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '4px 8px', marginRight: 'var(--space-3)' }}>
              ← Back
            </button>
            <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
              Assign Learners
            </span>
            <div style={{ flex: 1 }} />
            <button type="button" onClick={() => setStep('assignment-type')} style={{
              height: '36px', padding: '0 var(--space-5)',
              background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-text-on-primary)', cursor: 'pointer',
            }}>
              Continue
            </button>
          </header>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <AssignLearnersStep
              learners={learningPathData.learners}
              subStep="select"
              onSelectedCountChange={() => {}}
            />
          </div>
        </div>
      )}

      {step === 'assignment-type' && (
        <AssignmentTypeSelector
          onSelect={handleAssignmentTypeSelect}
          onBack={() => setStep('assign-learners')}
        />
      )}

      {step === 'assignment-time' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {assignmentType === 'dripped' ? (
            <DrippedAssignmentTime
              lessons={lessons}
              lessonDates={lessonDates}
              onLessonDatesChange={setLessonDates}
              onNext={handleAssignmentTimeContinue}
              onBack={() => setStep('assignment-type')}
            />
          ) : (
            <>
              <header style={{
                display: 'flex', alignItems: 'center', height: '56px', padding: '0 var(--space-6)',
                background: 'var(--color-bg-primary)', borderBottom: '2px solid var(--color-primary)', flexShrink: 0,
              }}>
                <button type="button" onClick={() => setStep('assignment-type')} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '4px 8px', marginRight: 'var(--space-3)' }}>
                  ← Back
                </button>
                <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                  Assignment Time
                </span>
                <div style={{ flex: 1 }} />
                <button type="button" onClick={handleAssignmentTimeContinue} style={{
                  height: '36px', padding: '0 var(--space-5)',
                  background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
                  fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
                  color: 'var(--color-text-on-primary)', cursor: 'pointer',
                }}>
                  Continue
                </button>
              </header>
              <div style={{ flex: 1, overflowY: 'auto' }}>
                <AssignmentTimeStep selectedCount={0} />
              </div>
            </>
          )}
        </div>
      )}

      {step === 'completion' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <header style={{
            display: 'flex', alignItems: 'center', height: '56px', padding: '0 var(--space-6)',
            background: 'var(--color-bg-primary)', borderBottom: '2px solid var(--color-primary)', flexShrink: 0,
          }}>
            <button type="button" onClick={() => setStep('assignment-time')} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '4px 8px', marginRight: 'var(--space-3)' }}>
              ← Back
            </button>
            <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
              Completion Settings
            </span>
            <div style={{ flex: 1 }} />
            <button type="button" onClick={() => router.push('/')} style={{
              height: '36px', padding: '0 var(--space-5)',
              background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-text-on-primary)', cursor: 'pointer',
            }}>
              Done
            </button>
          </header>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            <CompletionStep
              cards={learningPathData.completionCards}
              certificateFields={learningPathData.certificateFields}
            />
          </div>
        </div>
      )}

    </div>
  );
}

function generateLessonsFromFiles(files: UploadedFile[], sourceType: SourceType): Lesson[] {
  if (sourceType === 'structured-book') {
    const refName = files.length > 0 ? files[0].name : 'Uploaded PDF';
    return [
      { id: 'l1', title: 'Introduction and Overview', description: 'Getting started with the fundamentals', topics: [{ id: 't1', title: 'Course Introduction' }, { id: 't2', title: 'Learning Goals' }], learningObjectives: [], sourceRef: refName, content: ['This lesson provides an overview of the course and sets the foundation for what you will learn. We cover the key objectives and outline the learning journey ahead.', 'By the end of this lesson, you will understand the scope of the course and be prepared to dive into the core material.'] },
      { id: 'l2', title: 'Core Concepts', description: 'Understanding the fundamental principles', topics: [{ id: 't3', title: 'Fundamental Principles' }, { id: 't4', title: 'Key Terminology' }], learningObjectives: [], sourceRef: refName, content: ['In this lesson, we explore the core concepts that form the backbone of the subject matter. Understanding these fundamentals is essential for mastering the advanced topics that follow.', 'We will define key terminology and establish a common vocabulary that will be used throughout the rest of the course.'] },
      { id: 'l3', title: 'Advanced Topics', description: 'Diving deeper into complex areas', topics: [{ id: 't5', title: 'Advanced Techniques' }], learningObjectives: [], sourceRef: refName, content: ['Building on the fundamentals, this lesson introduces advanced techniques and strategies. You will learn how to apply these concepts in real-world scenarios.'] },
      { id: 'l4', title: 'Practical Applications', description: 'Hands-on exercises and case studies', topics: [{ id: 't6', title: 'Case Studies' }, { id: 't7', title: 'Hands-on Exercises' }], learningObjectives: [], sourceRef: refName, content: ['This lesson focuses on practical applications through case studies and hands-on exercises. You will work through real examples to solidify your understanding.', 'Each case study is designed to challenge your comprehension and help you develop problem-solving skills in context.'] },
      { id: 'l5', title: 'Summary and Next Steps', description: 'Wrapping up and looking ahead', topics: [{ id: 't8', title: 'Key Takeaways' }], learningObjectives: [], sourceRef: refName, content: ['In this final lesson, we summarize the key takeaways from the course and discuss next steps for continued learning and professional development.'] },
    ];
  }

  // Multi-doc or Videos: each file becomes a lesson
  return files.map((file, i) => {
    const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]/g, ' ');
    const icon = sourceType === 'videos' ? '🎥' : '📎';
    return {
      id: 'l' + (i + 1),
      title: cleanName,
      description: '',
      topics: [],
      learningObjectives: [],
      sourceRef: `${icon} From: ${file.name}`,
      content: [],
    };
  });
}
