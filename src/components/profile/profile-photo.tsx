import Image from "next/image";

export function ProfilePhoto({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-[inherit] ${className ?? ""}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(133,255,116,0.18),transparent_50%),linear-gradient(180deg,rgba(22,25,22,0.7),rgba(4,7,5,0.95))]">
        <Image
          src="/profile-photo.jpg"
          alt="Sushil Kumar profile photo"
          fill
          priority={priority}
          sizes="(max-width: 1024px) 280px, 340px"
          className="object-cover object-left"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(128,255,120,0.08),transparent_32%,rgba(0,0,0,0.18)_75%,rgba(0,0,0,0.45))]" />
      </div>
    </div>
  );
}
