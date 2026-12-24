import { useState } from "react";
import Image from "next/image";
import { BASE_PATH } from "@/utils/const";

interface ScanProfileImageProps {
  src: string | null;
}

function ScanProfileImage({ src }: ScanProfileImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showPhoto = !!src && failedSrc !== src;

  if (!showPhoto) {
    return (
      <Image
        width={120}
        height={150}
        src={`${BASE_PATH}/scan_placeholder.png`}
        alt="Scan Placeholder"
        className="mx-auto mb-4"
      />
    );
  }

  return (
    <Image
      width={120}
      height={150}
      src={src}
      alt="Participant photo"
      unoptimized
      onError={() => setFailedSrc(src)}
      className="mx-auto mb-4 h-[150px] w-[120px] rounded-2xl object-cover"
    />
  );
}

export default ScanProfileImage;
