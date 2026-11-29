import { useState } from 'react';
import { Camera } from 'lucide-react';
import type { ClinicPhotoSlot } from '../data/clinicData';

interface ClinicPhotoFrameProps {
  slot: ClinicPhotoSlot;
  className?: string;
  priority?: boolean;
  onInspect?: (slot: ClinicPhotoSlot) => void;
}

export function ClinicPhotoFrame({
  slot,
  className = '',
  priority = false,
  onInspect,
}: ClinicPhotoFrameProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const isClickable = loaded && Boolean(onInspect);

  const content = (
    <figure
      className={`relative m-0 overflow-hidden rounded-[20px] bg-gradient-to-br from-[#cfe9f3] to-[#b7e4e2] shadow-[0_14px_34px_rgba(11,37,69,0.14)] grid place-items-center ${
        isClickable ? 'cursor-zoom-in group' : ''
      } ${className}`}
    >
      {!loaded && (
        <div className="flex flex-col items-center justify-center gap-2 p-5 text-center select-none">
          <Camera className="w-6 h-6 text-[#0b2545]/70" aria-hidden="true" />
          <span className="text-[#0b2545] font-semibold text-[15px]">
            {slot.label}
          </span>
        </div>
      )}

      {!failed && (
        <img
          src={slot.src}
          alt={slot.alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth > 0) {
              setLoaded(true);
            } else {
              setFailed(true);
            }
          }}
          onError={() => setFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover ${
            slot.objectPositionClass || 'object-center'
          } transition-all duration-500 ${
            loaded ? 'opacity-100 group-hover:scale-[1.04]' : 'opacity-0 pointer-events-none'
          }`}
        />
      )}
    </figure>
  );

  if (isClickable && onInspect) {
    return (
      <button
        type="button"
        onClick={() => onInspect(slot)}
        aria-label={`View ${slot.label} larger`}
        className="block w-full text-left rounded-[20px] focus-visible:outline-3 focus-visible:outline-[#2dd4bf]"
      >
        {content}
      </button>
    );
  }

  return content;
}
