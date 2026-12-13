import React, { useState } from "react";

import UploadCloud from "@/assets/icons/upload-cloud.svg";
import { cn } from "cn";

interface ImageUploaderProps {
  files: File[];
  onChange: (files: File[]) => void;
  maxFiles?: number;
}

const ImageUploader = ({
  files,
  onChange,
  maxFiles = 1,
}: ImageUploaderProps) => {
  const inputId = React.useId();

  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (selectedFiles: FileList | File[]) => {
    const validFiles = Array.from(selectedFiles).filter(
      (file) => file.type === "image/webp",
    );

    if (validFiles.length !== selectedFiles.length) {
      alert("Only WEBP files are allowed!");
    }

    if (maxFiles === 1) {
      if (validFiles.length > 0) {
        onChange([validFiles[0]]);
      }
      return;
    }

    const remainingSlots = maxFiles - files.length;

    if (remainingSlots <= 0) {
      alert(`You can upload maximum ${maxFiles} images!`);
      return;
    }

    const acceptedFiles = validFiles.slice(0, remainingSlots);

    if (validFiles.length > remainingSlots) {
      alert(`You can upload maximum ${maxFiles} images!`);
    }

    onChange([...files, ...acceptedFiles]);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    handleFiles(e.dataTransfer.files);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }

    e.target.value = "";
  };

  return (
    <div className="flex justify-center">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "flex flex-col items-center justify-center rounded-md border-2 border-dotted border-black/30 p-12 transition",
          isDragging &&
            "shadow-primary/20 scale-102 bg-black/20 text-white shadow-md",
        )}
      >
        <UploadCloud />

        <div className="my-6 flex flex-col items-center justify-center gap-2 text-center">
          <p className="text-xl font-bold">
            Click to upload or drag and drop
          </p>

          <p>
            Allowed format only:{" "}
            <span className="text-5d87ff font-medium">Webp</span>
          </p>
        </div>

        <label
          htmlFor={inputId}
          className={cn(
            "flex cursor-pointer rounded-md bg-black px-4 py-2 text-white transition hover:scale-105 active:scale-100",
            isDragging && "bg-white text-black",
          )}
        >
          <input
            id={inputId}
            type="file"
            accept="image/webp"
            multiple={maxFiles > 1}
            className="hidden"
            onChange={handleChange}
          />

          <span className="text-center text-sm font-medium">
            {isDragging ? "Drop" : "Drag & Drop | Browse File"}
          </span>
        </label>
      </div>
    </div>
  );
};

export default ImageUploader;