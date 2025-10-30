import { useEffect, useRef, useState } from 'react';
import { Camera } from 'lucide-react';

interface CameraViewProps {
  onObjectDetected?: (object: string) => void;
  isBlurred?: boolean;
}

export default function CameraView({ onObjectDetected, isBlurred }: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);

  useEffect(() => {
    async function setupCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setHasPermission(true);
        }
      } catch (error) {
        console.error('Camera access denied:', error);
        setHasPermission(false);
      }
    }

    setupCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleDetection = () => {
    setIsDetecting(true);
    setTimeout(() => {
      setIsDetecting(false);
      if (onObjectDetected) {
        onObjectDetected('water bottle');
      }
    }, 800);
  };

  return (
    <div className={`absolute inset-0 bg-[#005F6B] transition-all duration-400 ${isBlurred ? 'camera-blurred' : ''}`}>
      {hasPermission === false && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-[#FDFDFD] z-10">
          <Camera className="w-16 h-16 mb-4 opacity-50" />
          <p className="text-lg font-light">Camera access required</p>
          <p className="text-sm opacity-75 mt-2">Please enable camera permissions</p>
        </div>
      )}

      {hasPermission === true && (
        <>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />

          {isDetecting && (
            <div className="camera-loading-spinner">
              <div className="spinner" />
            </div>
          )}

          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            onClick={handleDetection}
          >
            <div className={`reticle ${isDetecting ? 'detecting' : ''}`}>
              <div className="reticle-inner" />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
