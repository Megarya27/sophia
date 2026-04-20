'use client';

import React from 'react';

interface Speaker {
  id: string;
  name: string;
  initials: string;
  color: string;
}

interface TranscriptSegment {
  speaker: string;
  time: string;
  text: string;
  tags?: string[];
}

interface TranscriptViewerProps {
  speakers: Speaker[];
  segments: TranscriptSegment[];
  highlights?: string[];
}

const tagColors: Record<string, string> = {
  'Inquiry': 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200',
  'Inclusion': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-200',
  'Challenge': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200',
  'Decision': 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200',
  'Ownership': 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200',
};

export function TranscriptViewer({ speakers, segments, highlights = [] }: TranscriptViewerProps) {
  const getSpeakerColor = (speakerId: string) => {
    const speaker = speakers.find(s => s.id === speakerId);
    return speaker?.color || 'bg-gray-300';
  };

  return (
    <div className="space-y-4">
      {segments.map((segment, idx) => {
        const speaker = speakers.find(s => s.id === segment.speaker);
        const isHighlighted = highlights.includes(segment.text);

        return (
          <div
            key={idx}
            className={`p-4 rounded-lg border transition-colors ${
              isHighlighted
                ? 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800'
                : 'bg-secondary border-border dark:bg-secondary'
            }`}
          >
            <div className="flex gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold text-white flex-shrink-0 ${getSpeakerColor(segment.speaker)}`}>
                {speaker?.initials || '?'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-foreground">{speaker?.name || 'Unknown'}</span>
                  <span className="text-sm text-muted-foreground">{segment.time}</span>
                </div>
                <p className="text-foreground leading-relaxed">{segment.text}</p>
                {segment.tags && segment.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {segment.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className={`text-xs px-2 py-1 rounded font-medium ${tagColors[tag] || 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
