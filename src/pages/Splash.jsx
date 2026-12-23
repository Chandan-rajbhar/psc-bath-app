import { useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Splash({ onComplete }) {
  const navigate = useNavigate();

  const handleFinish = useCallback(() => {
    if (onComplete) {
      onComplete();
    } else {
      navigate('/home', { replace: true });
    }
  }, [onComplete, navigate]);

  useEffect(() => {
    const timer = setTimeout(handleFinish, 2200);
    return () => clearTimeout(timer);
  }, [handleFinish]);

  return (
    <div className="min-h-dvh w-full bg-[#F8F9FB] md:bg-[#E6EAF2] md:py-5 md:px-4 md:flex md:items-center md:justify-center">
      <div className="relative w-full md:w-[396px] h-dvh md:h-[min(852px,calc(100dvh-2.5rem))]">
        <span
          aria-hidden="true"
          className="hidden md:block absolute -left-[3px] top-24 w-[3px] h-6 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden md:block absolute -left-[3px] top-34 w-[3px] h-11 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden md:block absolute -left-[3px] top-48 w-[3px] h-11 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden md:block absolute -right-[3px] top-36 w-[3px] h-16 bg-[#2c3136] rounded-r-sm shadow-xs"
        />

        <div
          role="button"
          tabIndex={0}
          aria-label="Enter PSCBATH Showroom"
          onClick={handleFinish}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleFinish();
            }
          }}
          className="relative flex w-full h-full bg-[#F8F9FB] text-[#121826] overflow-hidden md:rounded-[2.25rem] md:border-[6px] md:border-[#121826] md:shadow-[0_24px_60px_rgba(18,24,38,0.22)] cursor-pointer"
        >
          <img
            src="/images/splash-screen.jpg"
            alt="PSCBATH — Transform Your Bathroom Dreams into Reality"
            className="w-full h-full object-cover object-center animate-page-in"
          />
          <div
            aria-label="Loading"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            className="absolute bottom-[11.5%] left-1/2 -translate-x-1/2 w-[47%] h-[7px] rounded-full bg-[#E3D8CA] overflow-hidden shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]"
          >
            <div className="h-full rounded-full bg-[#261E16] animate-splash-progress" />
          </div>
        </div>
      </div>
    </div>
  );
}
