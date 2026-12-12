import React, { useEffect, useState } from "react";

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

  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleFile = (file: File | undefined) => {
    if (!file) return;

    if (file.type !== "image/webp") {
      alert("Only WEBP files are allowed!");
      return;
    }

    if (files.length >= maxFiles) {
      alert(`You can upload maximum ${maxFiles} images!`);
      return;
    }

    if (maxFiles > 1) {
      onChange([...files, file]);
    } else {
      onChange([file]);
    }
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

    const droppedFile = e.dataTransfer.files[0];
    handleFile(droppedFile);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0]);
    e.target.value = "";
  };

  useEffect(() => {
    console.log("FILES CHANGED:", files);
    console.log("FILES LENGTH:", files.length);
  }, [files]);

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
          <p className="text-xl font-bold">Click to upload or drag and drop</p>
          <p>
            Allowed format only:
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
