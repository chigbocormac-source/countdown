import Image from "next/image";

export default function Logo({ size = 44 }: { size?: number }) {
  return (
    <Image
      src="/logo.png"
      alt="COUNTDOWN"
      width={size}
      height={size}
      className="object-contain mix-blend-screen"
      priority
    />
  );
}