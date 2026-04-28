import { useInViewport } from '@/hooks/useInViewport';
import { useIsMobile } from '@/hooks/useIsMobile';
import { ModelViewer } from './ModelViewer';
import type { ModelViewerProps } from './ModelViewer';
import { ModelViewerMobile } from './ModelViewerMobile';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

interface ModelLoaderProps extends ModelViewerProps {
  alt?: string;
  enableAR?: boolean;
  placeholderHeight?: string;
}

export function ModelLoader({
  url,
  alt,
  enableAR = true,
  placeholderHeight = '400px',
  ...viewerProps
}: ModelLoaderProps) {
  const [ref, inView] = useInViewport({ threshold: 0.05, rootMargin: '150px' });
  const isMobile = useIsMobile();

  return (
    <div
      ref={ref}
      style={{ width: '100%', height: placeholderHeight, position: 'relative' }}
    >
      {!inView ? (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(15, 15, 30, 0.5)',
            borderRadius: '12px',
          }}
        >
          <LoadingSpinner label="Loading model..." />
        </div>
      ) : isMobile ? (
        <ModelViewerMobile
          url={url}
          alt={alt}
          enableAR={enableAR}
          autoRotate={viewerProps.autoRotate}
          style={{ width: '100%', height: '100%' }}
        />
      ) : (
        <ModelViewer
          url={url}
          style={{ width: '100%', height: '100%' }}
          {...viewerProps}
        />
      )}
    </div>
  );
}
