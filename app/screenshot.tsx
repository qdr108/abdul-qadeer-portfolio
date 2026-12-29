import Image from "next/image";
export default function Screenshot({
  id,
  index = 0,
  alt,
  eager = false,
  priority = false,
}: {
  id: string;
  index?: number;
  alt: string;
  eager?: boolean;
  priority?: boolean;
}) {
  const src = `/projects/${id}-${index}`;
  return (
    <picture>
      <source media="(min-resolution: 2.1dppx)" srcSet={src + ".webp"} />
      <Image
        src={src + "-small.webp"}
        alt={alt}
        width={320}
        height={id === "1558076083" ? 569 : 694}
        draggable={false}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        unoptimized
      />
    </picture>
  );
}
