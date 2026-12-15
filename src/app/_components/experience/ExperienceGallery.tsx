"use client";

import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Images } from "lucide-react";
import { BrutalButton } from "../common/BrutalButton";

const ExperienceGalleryModal = lazy(() => import("./ExperienceGalleryModal"));

type Props = {
  title: string;
  images: readonly string[];
};

export default function ExperienceGallery({ title, images }: Props) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (wasOpenRef.current && !open) {
      triggerRef.current?.focus();
    }
    wasOpenRef.current = open;
  }, [open]);

  return (
    <>
      <BrutalButton
        ref={triggerRef}
        size="sm"
        className="gap-2 text-xs"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Images size={14} aria-hidden="true" />
        View Gallery
      </BrutalButton>

      {open && (
        <Suspense fallback={null}>
          <ExperienceGalleryModal
            title={title}
            images={images}
            onClose={handleClose}
          />
        </Suspense>
      )}
    </>
  );
}
