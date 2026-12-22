import React, { useState } from 'react';
import { Wrench, Gauge, Cpu, Camera, Server } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ProjectImageFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  category?: string;
  projectId?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
}

const getIcon = (projectId?: string) => {
  switch (projectId) {
    case 'tachyon-chassis':
      return <Wrench className="w-7 h-7 text-[#ef4444]" aria-hidden="true" />;
    case 'flash-telemetry':
      return <Gauge className="w-7 h-7 text-[#ef4444]" aria-hidden="true" />;
    case 'six-actuator-arm':
      return <Cpu className="w-7 h-7 text-[#ef4444]" aria-hidden="true" />;
    case 'ai-vision-camera':
      return <Camera className="w-7 h-7 text-[#ef4444]" aria-hidden="true" />;
    case 'rpi-nas':
      return <Server className="w-7 h-7 text-[#ef4444]" aria-hidden="true" />;
    default:
      return <Wrench className="w-7 h-7 text-[#ef4444]" aria-hidden="true" />;
  }
};

export const ProjectImageFrame: React.FC<ProjectImageFrameProps> = ({
  src,
  alt,
  fallbackTitle,
  category,
  projectId,
  className,
  imgClassName,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={cn(
          'relative w-full h-full bg-[#111419] bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:28px_28px] flex flex-col items-center justify-center p-6 text-center select-none',
          className
        )}
      >
        <div className="w-14 h-14 rounded-2xl bg-[#171b22] border border-[#232933] flex items-center justify-center mb-4">
          {getIcon(projectId)}
        </div>
        {category && (
          <span className="text-xs text-[#6e7a8a] mb-1">{category}</span>
        )}
        <span className="font-display text-sm sm:text-base font-semibold text-[#e2e8f0] max-w-[26ch] leading-snug">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div className={cn('w-full h-full overflow-hidden bg-[#111419]', className)}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={cn('w-full h-full object-cover object-center', imgClassName)}
      />
    </div>
  );
};
