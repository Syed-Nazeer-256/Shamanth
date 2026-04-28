import { useEffect } from 'react';

interface ModelViewerMobileProps {
  url: string;
  alt?: string;
  enableAR?: boolean;
  autoRotate?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function ModelViewerMobile({
  url,
  alt = '3D Model',
  enableAR = true,
  autoRotate = true,
  className = '',
  style,
}: ModelViewerMobileProps) {
  useEffect(() => {
    // Dynamically inject @google/model-viewer script once
    if (!document.querySelector('script[data-model-viewer]')) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js';
      script.dataset.modelViewer = 'true';
      document.head.appendChild(script);
    }
  }, []);

  // Use createElement to avoid JSX namespace issues with custom elements
  const attrs: Record<string, string | boolean | undefined> = {
    src: url,
    alt,
    'camera-controls': 'true',
    'shadow-intensity': '1',
    exposure: '0.8',
    loading: 'lazy',
    reveal: 'auto',
    class: className,
  };

  if (autoRotate) attrs['auto-rotate'] = 'true';
  if (enableAR) {
    attrs['ar'] = 'true';
    attrs['ar-modes'] = 'webxr scene-viewer quick-look';
  }

  return (
    <div
      className={className}
      style={{ width: '100%', height: '100%', ...style }}
      ref={(div) => {
        if (!div) return;
        // Mount model-viewer as a real DOM element
        if (!div.querySelector('model-viewer')) {
          const mv = document.createElement('model-viewer') as HTMLElement;
          Object.entries(attrs).forEach(([k, v]) => {
            if (v !== undefined && v !== false) mv.setAttribute(k, String(v));
          });
          mv.style.cssText = `width:100%;height:100%;background:transparent;--progress-bar-color:#00f5ff;`;
          div.appendChild(mv);
        }
      }}
    />
  );
}
