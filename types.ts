
export enum UserLevel {
  Beginner = 'Beginner',
  Advanced = 'Advanced',
  Professional = 'Professional',
}

export enum Feature {
  Chat = 'Chat',
  Pronunciation = 'Pronunciation',
  Vocabulary = 'Vocabulary',
  Writing = 'Writing Assistant',
  Simulation = 'Role-Play Simulation',
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export interface GroundingChunk {
  web: {
    uri: string;
    title: string;
  };
}
