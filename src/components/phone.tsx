import Image, { type StaticImageData } from "next/image";

type PhoneProps = { image: StaticImageData; alt: string; sizes: string; className?: string };

export function Phone({ image, alt, sizes, className = "" }: PhoneProps) {
  return (
    <div className={`rounded-phone bg-ink p-[2.4%] ${className}`}>
      <Image src={image} alt={alt} sizes={sizes} className="h-auto w-full rounded-phone" />
    </div>
  );
}
