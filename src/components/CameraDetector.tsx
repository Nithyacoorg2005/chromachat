import  { useRef, useEffect } from 'react';
import * as cocoSsd from '@tensorflow-models/coco-ssd';
import '@tensorflow/tfjs';

// --- This is the CSS from before. ---
// You can put this in your 'index.css' or 'App.css' file.
/*
.camera-container {
  width: 100%;
  height: 100%; 
  position: relative;
  overflow: hidden;
}

#webcam,
#detection-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

#webcam {
  object-fit: cover;
}

#detection-canvas {
  z-index: 10; 
}
*/

export function CameraDetector() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Main detection loop
  const runDetection = async (model: cocoSsd.ObjectDetection) => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    // Set canvas dimensions
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Detect objects
    const predictions = await model.detect(video);
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // --- Draw predictions ---
    ctx.strokeStyle = '#00FF00'; // Green
    ctx.lineWidth = 4;
    ctx.font = '24px Arial';
    ctx.fillStyle = '#00FF00';

    predictions.forEach(prediction => {
      // Draw the box
      ctx.strokeRect(
        prediction.bbox[0],
        prediction.bbox[1],
        prediction.bbox[2],
        prediction.bbox[3]
      );
      
      // Draw the label
      const label = `${prediction.class}: ${Math.round(prediction.score * 100)}%`;
      ctx.fillText(label, prediction.bbox[0], prediction.bbox[1] - 5);

      // --- 🚀 YOUR RESULT IS HERE 🚀 ---
      // This is where you get the detected object name
      if (prediction.score > 0.6) { // 60% confidence
         console.log(prediction.class); // e.g., "cup", "bottle", "laptop"
         // TODO: Pass this 'prediction.class' to the Gemini API
      }
      // ---------------------------------
    });

    // Loop forever
    requestAnimationFrame(() => runDetection(model));
  };

  // Load model and start camera
  useEffect(() => {
    let model: cocoSsd.ObjectDetection;

    async function setup() {
      // 1. Load the COCO-SSD model
      console.log("Loading model...");
      model = await cocoSsd.load();
      console.log("Model loaded.");

      // 2. Start the camera
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            'video': { facingMode: 'environment' }
          });
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            // When video is ready, start detection
            videoRef.current.addEventListener('loadeddata', () => {
              console.log("Camera ready. Starting detection.");
              runDetection(model);
            });
          }
        } catch (err) {
          console.error("Error accessing camera:", err);
        }
      }
    }
    
    setup();
    
    // Cleanup function
    return () => {
        if(videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            const tracks = stream.getTracks();
            tracks.forEach(track => track.stop());
        }
    }

  }, []); // Empty array means this runs once when component mounts

  return (
    <div className="camera-container">
      <video
        id="webcam"
        ref={videoRef}
        autoPlay
        muted
        playsInline
      />
      <canvas
        id="detection-canvas"
        ref={canvasRef}
      />
    </div>
  );
}