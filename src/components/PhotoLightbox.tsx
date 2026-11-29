import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ClinicPhotoSlot } from '../data/clinicData';

interface PhotoLightboxProps {
  photo: ClinicPhotoSlot | null;
  onClose: () => void;
}

export function PhotoLightbox({ photo, onClose }: PhotoLightboxProps) {
  useEffect(() => {
    if (!photo) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-[#050f1e]/90 grid place-items-center p-4"
    >
      <button
        type="button"
        aria-label="Close photo"
        onClick={onClose}
        className="absolute top-3.5 right-3.5 w-11 h-11 rounded-full bg-white text-[#0b2545] grid place-items-center shadow-lg cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[880px] bg-white rounded-[16px] overflow-hidden shadow-2xl"
      >
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#0b2545]">
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${
              photo.objectPositionClass || 'object-center'
            }`}
          />
        </div>
        <div className="px-5 py-3.5 flex items-center justify-between gap-4 bg-white">
          <p className="text-[#0b2545] font-semibold text-[15px] m-0">
            {photo.label}
          </p>
          <span className="text-[#52637a] text-[13.5px]">{photo.alt}</span>
        </div>
      </div>
    </div>
  );
}
