"use client";

import { useEffect, useId, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { X } from "lucide-react";
import hutchinsonImg from "../../../../public/hutchinson.jpg";
import hutchinson2Img from "../../../../public/hutchinson2.jpg";

const GALLERY_ASSETS: Record<string, StaticImageData> = {
  "hutchinson.jpg": hutchinsonImg,
  "hutchinson2.jpg": hutchinson2Img,
};

type Props = {
  title: string;
  images: readonly string[];
  onClose: () => void;
};

export default function ExperienceGalleryModal({
  title,
  images,
  onClose,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  function requestClose() {
    dialogRef.current?.close();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) requestClose();
      }}
      className="gallery-dialog m-auto max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-3xl overflow-y-auto rounded-base border-2 border-border bg-white p-0 text-black shadow-light backdrop:bg-overlay"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-black/10 bg-white px-4 py-3 text-black sm:px-6 sm:py-4">
        <h2 id={headingId} className="font-mono text-sm font-semibold">
          {title} gallery
        </h2>
        <button
          type="button"
          onClick={requestClose}
          className="ml-auto grid size-11 shrink-0 place-items-center rounded-base border-2 border-black bg-white text-black shadow-light transition-colors hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-indigo-600"
        >
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">Close</span>
        </button>
      </div>
      <div className="flex flex-col gap-4 p-4 sm:p-6">
        {images.map((image, index) => {
          const asset = GALLERY_ASSETS[image];
          return asset ? (
            <Image
              key={image}
              src={asset}
              placeholder="blur"
              sizes="(max-width: 768px) calc(100vw - 4rem), 720px"
              className="h-auto w-full rounded-md border-2 border-black"
              alt={`${title}, photo ${index + 1} of ${images.length}`}
            />
          ) : (
            <Image
              key={image}
              src={`/${image}`}
              width={1280}
              height={960}
              sizes="(max-width: 768px) calc(100vw - 4rem), 720px"
              className="h-auto w-full rounded-md border-2 border-black"
              alt={`${title}, photo ${index + 1} of ${images.length}`}
            />
          );
        })}
      </div>
    </dialog>
  );
}
