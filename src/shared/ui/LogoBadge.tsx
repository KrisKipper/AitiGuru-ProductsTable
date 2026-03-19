import { cn } from '../lib/cn';

type LogoBadgeProps = {
  src: string;
  alt: string;
  className?: string;
};

export const LogoBadge = ({ src, alt, className }: LogoBadgeProps) => {
  return (
    <div
      className={cn(
        "relative w-[52px] h-[52px] rounded-full border-[3px] border-white p-[8px] flex justify-center items-center shadow-[0px_12px_8px_0px_rgba(0,0,0,0.03)] mx-auto before:pointer-events-none before:content-[''] before:absolute before:inset-0 before:bg-[linear-gradient(180deg,rgba(35,35,35,0.03)_0%,rgba(35,35,35,0)_50%)] overflow-hidden",
        className,
      )}
    >
      <img src={src} alt={alt} className='w-[35px] h-[34px] object-contain' />
    </div>
  );
};
