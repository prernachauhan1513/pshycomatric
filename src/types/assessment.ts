export type TraitKey = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export type ClassLevel = 10 | 12;

export type Class12Stream = 'PCB' | 'PCM' | 'Commerce' | 'Humanities';

export interface StudentProfile {
  studentName: string;
  classLevel: ClassLevel;
  currentStream: Class12Stream | null;
}

export interface Question {
  id: number;
  text: string;
  textHi: string;
  context: string;
  contextHi: string;
  trait: TraitKey;
}

export type TraitScores = Record<TraitKey, number>;

export interface StreamRecommendation {
  name:
    | 'PCM'
    | 'PCB'
    | 'Commerce w/ Maths'
    | 'Commerce w/o Maths'
    | 'Humanities'
    | 'Diploma/Vocational';
  matchPercent: number;
  tagline: string;
  subjectFit: string[];
  whyItFits: string;
}

export interface RoadmapStep {
  phase: string;
  title: string;
  actions: string[];
}

export interface DegreeRecommendation {
  title: string;
  duration: string;
  matchPercent: number;
  focus: string;
}

export interface JobRoleRecommendation {
  title: string;
  matchPercent: number;
  domain: string;
}

export interface EntranceExam {
  name: string;
  target: string;
  timing: string;
}

export interface StarterSkill {
  name: string;
  why: string;
  firstStep: string;
}

export interface Class10Recommendations {
  kind: 'class10';
  topStreams: StreamRecommendation[];
  roadmap: RoadmapStep[];
}

export interface Class12Recommendations {
  kind: 'class12';
  topDegrees: DegreeRecommendation[];
  topRoles: JobRoleRecommendation[];
  entranceExams: EntranceExam[];
  starterSkills: StarterSkill[];
}

export type ReportRecommendations = Class10Recommendations | Class12Recommendations;

export interface PsychometricReport {
  id?: string;
  share_slug: string;
  student_name: string | null;
  class_level: ClassLevel;
  current_stream: Class12Stream | null;
  answers: Record<number, number>;
  trait_scores: TraitScores;
  top_traits: [TraitKey, TraitKey];
  persona_title: string;
  persona_summary: string;
  recommendations: ReportRecommendations;
  created_at: string;
  storage_source?: 'supabase' | 'local';
}

export interface AssessmentDraft {
  profile: StudentProfile;
  currentStep: 'profile' | 'questions';
  currentQuestionIndex: number;
  answers: Record<number, number>;
  updatedAt: string;
}
