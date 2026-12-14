import React from 'react';
import {
  WhatIsLlmScene,
  TokensVocabScene,
  EmbeddingsSizesScene,
  BottleneckAttentionScene,
  ModelingStylesScene,
  TransformerStackScene,
} from './scenes/LlmCoreScenes';
import {
  NextTokenPretrainingScene,
  FineTuningRlhfScene,
  OverfittingGenerativeScene,
  FoundationHardwareScene,
  EndToEndPipelineScene,
  RealitiesLimitsRecapScene,
} from './scenes/LlmTrainingLimitsScenes';
import type { SceneVisualType } from '../data/lectureData';

interface SceneStageProps {
  sceneId: SceneVisualType;
  visualCue: number;
  isPlaying: boolean;
}

export const SceneStage: React.FC<SceneStageProps> = ({
  sceneId,
  visualCue,
  isPlaying,
}) => {
  switch (sceneId) {
    case 'what-is-llm':
      return <WhatIsLlmScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'tokens-vocab':
      return <TokensVocabScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'embeddings-sizes':
      return <EmbeddingsSizesScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'bottleneck-attention':
      return <BottleneckAttentionScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'modeling-styles':
      return <ModelingStylesScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'transformer-stack':
      return <TransformerStackScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'next-token-pretraining':
      return <NextTokenPretrainingScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'fine-tuning-rlhf':
      return <FineTuningRlhfScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'overfitting-generative':
      return <OverfittingGenerativeScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'foundation-hardware':
      return <FoundationHardwareScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'end-to-end-pipeline':
      return <EndToEndPipelineScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'realities-limits-recap':
      return <RealitiesLimitsRecapScene visualCue={visualCue} isPlaying={isPlaying} />;
    default:
      return null;
  }
};
