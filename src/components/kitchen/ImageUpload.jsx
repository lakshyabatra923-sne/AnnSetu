import React, { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon, Trash2, RefreshCw, AlertCircle } from 'lucide-react';
import { uploadFoodImage } from '../../services/kitchenService';

/**
 * Drag-and-drop and browse food image uploader with preview, replace, remove,
 * and file type/size validation (JPG, PNG, WEBP up to 5 MB).
 */
export function ImageUpload({ imageUrl, kitchenId, onChange, disabled = false }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const processFile = async (file) => {
    if (!file || disabled) return;
    setUploadError('');
    setIsUploading(true);
    try {
      const result = await uploadFoodImage(file, kitchenId);
      onChange(result.imageUrl);
    } catch (err) {
      setUploadError(err?.message || 'Unable to upload image.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileSelect = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
    event.target.value = '';
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  return (
    <div className="space-y-3">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileSelect}
        className="hidden"
        disabled={disabled || isUploading}
      />

      {imageUrl ? (
        <div className="overflow-hidden rounded-2xl border border-[#166534]/15 bg-[#F8FAF9]">
          <div className="relative h-56 w-full bg-[#052E16]/5">
            <img
              src={imageUrl}
              alt="Surplus food preview"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200/80 bg-white px-4 py-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#166534]">
              <ImageIcon className="h-4 w-4" aria-hidden="true" />
              Food image ready for NGO preview
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={disabled || isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1F2937] hover:border-[#10B981] hover:bg-[#ECFDF5]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replace</span>
              </button>

              <button
                type="button"
                disabled={disabled || isUploading}
                onClick={() => {
                  setUploadError('');
                  onChange('');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
            isDragging
              ? 'border-[#10B981] bg-[#ECFDF5]/60'
              : 'border-gray-300 bg-[#F8FAF9] hover:border-[#10B981]/60'
          }`}
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#166534]">
            <UploadCloud className="h-6 w-6" aria-hidden="true" />
          </span>

          <p className="mt-3 font-heading text-sm font-semibold text-[#052E16]">
            {isUploading
              ? 'Processing image...'
              : 'Drag & drop a food photograph here'}
          </p>
          <p className="mt-1 text-xs text-[#6B7280]">
            Supports JPG, PNG, or WEBP up to 5 MB (optional)
          </p>

          <button
            type="button"
            disabled={disabled || isUploading}
            onClick={() => fileInputRef.current?.click()}
            className="mt-4 inline-flex min-h-[38px] items-center justify-center rounded-xl border border-[#166534]/25 bg-white px-4 py-2 text-xs font-semibold text-[#166534] shadow-sm transition-colors hover:bg-[#ECFDF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            Browse Files
          </button>
        </div>
      )}

      {uploadError && (
        <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{uploadError}</span>
        </p>
      )}
    </div>
  );
}
