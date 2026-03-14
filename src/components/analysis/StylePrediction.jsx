import React from 'react';
import { Sparkles } from 'lucide-react';
import { styleColor } from '../../utils/helpers';

export default function StylePrediction({ style }) {
  return (
    <span className={`badge text-[11px] gap-1 ${styleColor(style)}`}>
      <Sparkles size={9} />
      {style}
    </span>
  );
}
