"use client";
import React from "react";
import Image from "next/image";

export type ImageCardProps = {
  src: string;
  alt: string;
  isBefore?: boolean;
};

export const ImageCard = ({ src, alt, isBefore = false }: ImageCardProps) => {
  return (
    <div className="relative w-64 h-48 md:w-80 md:h-64 rounded-2xl overflow-hidden shadow-lg bg-white flex-shrink-0 mx-2">
      <Image
        src={`/before+after/${src}`}
        alt={alt}
        fill
        className={`object-cover ${isBefore ? 'filter grayscale-[30%] brightness-75 contrast-75' : ''}`}
      />
    </div>
  );
};