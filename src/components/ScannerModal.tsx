import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import jsQR from 'jsqr';
import QRCode from 'qrcode';
import { Camera, Download, FileImage, QrCode, Upload, X } from 'lucide-react';
import type { TranslationStrings } from '../i18n/translations';
import type { CheckSource, DemoQrTestCase, Language, ParsedUpiPayload } from '../shared/types';
import { parseUpiUri } from '../shared/upiParser';

interface ScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQrExtracted: (payload: ParsedUpiPayload, source: CheckSource) => void;
  demoCases: DemoQrTestCase[];
  language: Language;
  t: TranslationStrings;
}

type ScannerTab = 'camera' | 'upload' | 'demo';

export function ScannerModal({
  isOpen,
  onClose,
  onQrExtracted,
  demoCases,
  language,
  t,
}: ScannerModalProps) {
  const [activeTab, setActiveTab] = useState<ScannerTab>('demo');
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [rawQrInput, setRawQrInput] = useState('');
  const [parseError, setParseError] = useState<string | null>(null);
  const [demoQrImages, setDemoQrImages] = useState<Record<string, string>>({});

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen || demoCases.length === 0) return;
    let cancelled = false;

    Promise.all(
      demoCases.map(async (c) => {
        const dataUrl = await QRCode.toDataURL(c.qrPayload, {
          width: 220,
          margin: 2,
          color: { dark: '#0f172a', light: '#ffffff' },
        });
        return [c.id, dataUrl] as const;
      })
    )
      .then((entries) => {
        if (!cancelled) {
          setDemoQrImages(Object.fromEntries(entries));
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [isOpen, demoCases]);

  const stopCamera = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    if (!isOpen) {
      stopCamera();
      setParseError(null);
      setCameraError(null);
    }
    return () => {
      stopCamera();
    };
  }, [isOpen]);

  const startCamera = async () => {
    setCameraError(null);
    setParseError(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(t.cameraUnavailableMsg);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      setCameraActive(true);

      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
          scanCameraFrame();
        }
      });
    } catch {
      setCameraError(t.cameraUnavailableMsg);
      stopCamera();
    }
  };

  const scanCameraFrame = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !streamRef.current) return;

    if (video.readyState === video.HAVE_ENOUGH_DATA) {
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);
        if (code?.data) {
          const parsed = parseUpiUri(code.data);
          if (parsed.success && parsed.payload) {
            stopCamera();
            onQrExtracted(parsed.payload, 'qr_camera');
            return;
          } else {
            setParseError(parsed.errorMessage || 'Scanned QR is not a valid UPI QR.');
          }
        }
      }
    }

    rafRef.current = requestAnimationFrame(scanCameraFrame);
  };

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    setParseError(null);
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setParseError('Unable to read uploaded image.');
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const decoded = jsQR(imageData.data, imageData.width, imageData.height);

        if (!decoded?.data) {
          setParseError(
            'No QR code could be detected inside this image. Try a clearer image or paste the UPI QR text.'
          );
          return;
        }

        const parsed = parseUpiUri(decoded.data);
        if (!parsed.success || !parsed.payload) {
          setParseError(parsed.errorMessage || 'Invalid UPI QR code.');
          return;
        }

        onQrExtracted(parsed.payload, 'qr_image');
      };
      img.onerror = () => {
        setParseError('Unsupported image file.');
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleParseRawText = () => {
    setParseError(null);
    const parsed = parseUpiUri(rawQrInput);
    if (!parsed.success || !parsed.payload) {
      setParseError(parsed.errorMessage || 'Invalid UPI QR payload.');
      return;
    }
    onQrExtracted(parsed.payload, 'qr_image');
  };

  const handleSelectDemoCase = (demo: DemoQrTestCase) => {
    setParseError(null);
    const parsed = parseUpiUri(demo.qrPayload);
    if (parsed.success && parsed.payload) {
      onQrExtracted(parsed.payload, 'qr_demo');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scanner-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl p-5 md:p-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <QrCode className="w-5 h-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <h2
              id="scanner-modal-title"
              className="text-lg font-semibold text-slate-900 dark:text-white"
            >
              {t.scannerTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => {
              setActiveTab('demo');
              stopCamera();
              setParseError(null);
            }}
            className={`px-3 py-2 min-h-[44px] rounded-lg text-xs md:text-sm font-medium transition-colors whitespace-nowrap truncate ${
              activeTab === 'demo'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t.scannerTabDemo}
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('upload');
              stopCamera();
              setParseError(null);
            }}
            className={`px-3 py-2 min-h-[44px] rounded-lg text-xs md:text-sm font-medium transition-colors whitespace-nowrap truncate ${
              activeTab === 'upload'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t.scannerTabUpload}
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('camera');
              setParseError(null);
            }}
            className={`px-3 py-2 min-h-[44px] rounded-lg text-xs md:text-sm font-medium transition-colors whitespace-nowrap truncate ${
              activeTab === 'camera'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t.scannerTabCamera}
          </button>
        </div>

        {parseError && (
          <div
            role="alert"
            className="mt-4 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-sm text-rose-800 dark:text-rose-200"
          >
            {parseError}
          </div>
        )}

        {activeTab === 'demo' && (
          <div className="mt-4 space-y-3">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.demoNoticeBanner}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {demoCases.map((demo) => {
                const label = language === 'ta' ? demo.labelTa : demo.labelEn;
                const desc = language === 'ta' ? demo.descriptionTa : demo.descriptionEn;
                const qrSrc = demoQrImages[demo.id];

                return (
                  <div
                    key={demo.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      {qrSrc ? (
                        <img
                          src={qrSrc}
                          alt={`QR code for ${demo.displayName}`}
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 rounded-lg border border-slate-200 dark:border-slate-700 bg-white shrink-0"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center shrink-0">
                          <QrCode className="w-6 h-6 text-slate-500" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                          {label}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{desc}</p>
                        <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 truncate">
                          {demo.upiId}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectDemoCase(demo)}
                        className="flex-1 min-h-[44px] px-3 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        {t.useDemoQrBtn}
                      </button>
                      {qrSrc && (
                        <a
                          href={qrSrc}
                          download={`${demo.id}.png`}
                          aria-label={`${t.downloadQrBtn} ${demo.displayName}`}
                          className="min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.downloadQrBtn}</span>
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'upload' && (
          <div className="mt-4 space-y-5">
            <label className="block cursor-pointer rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 p-6 text-center hover:border-blue-500 transition-colors">
              <FileImage
                className="w-8 h-8 mx-auto text-blue-700 dark:text-blue-400 mb-2"
                aria-hidden="true"
              />
              <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                {t.uploadQrPrompt}
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400 mt-1">
                {t.uploadQrHint}
              </span>
              <span className="mt-3 inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold">
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>{t.uploadQrPrompt}</span>
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="sr-only"
              />
            </label>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
              <label
                htmlFor="raw-qr-input"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                {t.pasteRawQrLabel}
              </label>
              <textarea
                id="raw-qr-input"
                rows={3}
                value={rawQrInput}
                onChange={(e) => setRawQrInput(e.target.value)}
                placeholder="upi://pay?pa=shopname@okaxis&pn=Shop%20Name&am=250&cu=INR"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button
                type="button"
                onClick={handleParseRawText}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 text-sm font-semibold transition-colors"
              >
                {t.parseRawQrBtn}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'camera' && (
          <div className="mt-4 space-y-4">
            <div className="relative rounded-xl overflow-hidden bg-slate-950 aspect-video flex items-center justify-center border border-slate-800">
              <video
                ref={videoRef}
                playsInline
                muted
                className={`w-full h-full object-cover ${cameraActive ? 'block' : 'hidden'}`}
              />
              <canvas ref={canvasRef} className="hidden" />
              {!cameraActive && (
                <div className="p-6 text-center max-w-sm">
                  <Camera className="w-10 h-10 mx-auto text-slate-400 mb-3" aria-hidden="true" />
                  <p className="text-sm text-slate-300">{cameraError || t.uploadQrHint}</p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3">
              {!cameraActive ? (
                <button
                  type="button"
                  onClick={startCamera}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold inline-flex items-center gap-2"
                >
                  <Camera className="w-4 h-4" aria-hidden="true" />
                  <span>{t.startCameraBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopCamera}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold"
                >
                  {t.stopCameraBtn}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
