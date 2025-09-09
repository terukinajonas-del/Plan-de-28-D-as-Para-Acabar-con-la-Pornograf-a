export interface QuestionStep {
  type: 'question';
  id: string;
  text: string;
  subtext?: string[];
  options: string[];
}

export interface InfoStep {
    type: 'info';
    id: string;
    title?: string;
    content: string[];
    image?: string;
    source?: {
        text: string;
        url: string;
    };
    outro: string;
}


export type QuizStep = QuestionStep | InfoStep;

export interface Answers {
  [questionId: string]: string;
}

export enum AppState {
    WELCOME = 'welcome',
    QUIZ = 'quiz',
    LOADING = 'loading',
    SALES = 'sales',
    // Deprecated state
    RESULTS = 'results'
}
