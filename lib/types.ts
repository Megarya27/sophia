export interface Dimension {
  name: string;
  value: number;
  color: string;
}

export interface GrowthRing {
  dimension: string;
  percentage: number;
  color: string;
}

export interface WorkingOnItem {
  number: number;
  title: string;
  description: string;
}

export interface Insight {
  dimension: string;
  direction: 'up' | 'down' | 'stable';
  color: string;
}

export interface TranscriptEntry {
  speaker: string;
  time: string;
  text: string;
  tags?: string[];
}

export interface MeetingAnalysis {
  id: string;
  title: string;
  date: string;
  duration: string;
  speakers: string[];
  transcript: TranscriptEntry[];
  dimensions: Dimension[];
  keyInsights: string[];
}
