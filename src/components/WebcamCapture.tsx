import { useRef, useState } from "react";
import Webcam from "react-webcam";

type Props = {
  onCapture: (img: string) => void;
};

export default function WebcamCapture({ onCapture }: Props) {
  const webcamRef = useRef<Webcam>(null);
  const [imgSrc, setImgSrc] = useState<string | null>(null);

  const capture = () => {
    const img = webcamRef.current?.getScreenshot();
    if (img) {
      setImgSrc(img);
      onCapture(img);
    }
  };

  return (
    <div style={{ marginBottom: 16 }}>
      {!imgSrc && (
        <>
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            style={{ width: "100%", maxWidth: 320 }}
          />
          <button onClick={capture} style={{ marginTop: 8 }}>
            Take Photo (Gesture)
          </button>
        </>
      )}

      {imgSrc && (
        <div>
          <img src={imgSrc} alt="Captured" style={{ width: 200 }} />
          <button style={{ marginTop: 8 }} onClick={() => setImgSrc(null)}>
            Retake
          </button>
        </div>
      )}
    </div>
  );
}
