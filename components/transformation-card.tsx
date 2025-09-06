"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";

export type TransformationCardProps = {
  before: string;
  after: string;
  title: string;
};

export const TransformationCard = ({ before, after, title }: TransformationCardProps) => {
  return (
    <div className="relative w-80 h-64 rounded-3xl overflow-hidden shadow-lg bg-white">
      <div className="grid grid-cols-2 h-full">
        {/* Before Image */}
        <div className="relative">
          <Image
            src={`/before+after/${before}`}
            alt={`${title} before transformation`}
            fill
            className="object-cover filter grayscale-[30%] brightness-75 contrast-75"
          />
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            BEFORE
          </div>
        </div>
        
        {/* After Image */}
        <div className="relative">
          <Image
            src={`/before+after/${after}`}
            alt={`${title} after transformation`}
            fill
            className="object-cover"
          />
          <div className="absolute top-2 left-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">
            AFTER
          </div>
        </div>
      </div>
      
      {/* Title */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
        <h3 className="text-white font-semibold text-sm text-center">{title}</h3>
      </div>
    </div>
  );
};