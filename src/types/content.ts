export type ContentStatus = 'verified' | 'proposed' | 'prototype';
export type EvidenceLevel = 'documented' | 'pending' | 'seed';
export type CtaIntent = 'apply' | 'explore' | 'learn' | 'contribute';

export interface PublicContentMeta {
  status: ContentStatus;
  evidence: EvidenceLevel;
  cta?: CtaIntent;
}

export const contentMeta = {
  verified: { status: 'verified', evidence: 'documented' } satisfies PublicContentMeta,
  proposed: { status: 'proposed', evidence: 'pending' } satisfies PublicContentMeta,
  prototype: { status: 'prototype', evidence: 'seed' } satisfies PublicContentMeta,
} as const;
