import {
  Activity,
  Crown,
  Layers,
  Scissors,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { SERVICES, type DentalServiceItem } from '../data/clinicData';

interface ServicesSectionProps {
  onEnquireService: (serviceName: string) => void;
}

function ServiceCardIcon({ icon }: { icon: DentalServiceItem['icon'] }) {
  const cls = 'w-6 h-6 text-[#0e8f8e]';
  switch (icon) {
    case 'stethoscope':
      return <Stethoscope className={cls} aria-hidden="true" />;
    case 'shieldCheck':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'activity':
      return <Activity className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'scissors':
      return <Scissors className={cls} aria-hidden="true" />;
    case 'crown':
      return <Crown className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="scroll-mt-[76px] py-14 md:py-[76px] bg-[#e8f5fa]"
    >
      <div className="max-w-[1100px] mx-auto px-5">
        <h2 className="font-serif-clinic text-[#0b2545] text-[clamp(1.7rem,4.5vw,2.4rem)] font-bold mb-3">
          Our dental services
        </h2>
        <p className="text-[#52637a] max-w-[40em] mb-7">
          Tap Enquire on any service to send us a message about it.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, index) => {
            const isFullRowFeature = index === SERVICES.length - 1;
            return (
              <article
                key={service.id}
                className={`bg-white border border-[#d6e3ec] rounded-[20px] p-[26px] shadow-[0_6px_20px_rgba(11,37,69,0.06)] flex transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(11,37,69,0.12)] ${
                  isFullRowFeature
                    ? 'sm:col-span-2 lg:col-span-3 flex-col lg:flex-row lg:items-center lg:justify-between gap-4'
                    : 'flex-col items-start'
                }`}
              >
                <div
                  className={
                    isFullRowFeature
                      ? 'flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-5 flex-1'
                      : 'flex flex-col items-start flex-1 w-full'
                  }
                >
                  <span
                    className="grid place-items-center w-[54px] h-[54px] rounded-[16px] bg-[#e8f5fa] shrink-0 mb-3.5 lg:mb-0"
                    aria-hidden="true"
                  >
                    <ServiceCardIcon icon={service.icon} />
                  </span>

                  <div className={isFullRowFeature ? '' : 'mt-3.5 flex-1 flex flex-col'}>
                    <h3 className="font-serif-clinic text-[#0b2545] text-[1.2rem] font-bold mb-2">
                      {service.name}
                    </h3>

                    <p className="text-[#52637a] text-[16px] m-0">
                      {service.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onEnquireService(service.name)}
                  aria-label={`Enquire about ${service.name}`}
                  className={`px-[18px] py-[9px] rounded-full bg-[#e8f5fa] text-[#0b2545] hover:bg-[#0e8f8e] hover:text-white font-semibold text-[15px] transition-colors cursor-pointer shrink-0 ${
                    isFullRowFeature ? 'self-start lg:self-center' : 'mt-4 self-start'
                  }`}
                >
                  Enquire
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
