import { useState, useCallback } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type ImageUploadProps = {
  onImageSelect: (file: File) => void;
  onAnalyze?: () => void;
  isAnalyzing?: boolean;
};

export function ImageUpload({ onImageSelect, onAnalyze, isAnalyzing }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = useCallback(
    (file: File | null) => {
      if (file && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
        onImageSelect(file);
      }
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      handleFileChange(file);
    },
    [handleFileChange]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const clearImage = useCallback(() => {
    setPreview(null);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Upload Patient Image</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/50"
          }`}
        >
          {preview ? (
            <div className="space-y-4">
              <div className="relative inline-block">
                <img
                  src={preview}
                  alt="Preview"
                  className="max-h-64 rounded-lg"
                  data-testid="img-preview"
                />
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={clearImage}
                  data-testid="button-clear-image"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <ImageIcon className="h-8 w-8 text-primary" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium">
                  Drag and drop or click to upload
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Supports JPG, PNG (Max 10MB)
                </p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                className="hidden"
                id="image-upload"
                data-testid="input-image-upload"
              />
              <label htmlFor="image-upload">
                <Button variant="outline" asChild data-testid="button-browse">
                  <span className="cursor-pointer">
                    <Upload className="h-4 w-4 mr-2" />
                    Browse Files
                  </span>
                </Button>
              </label>
            </div>
          )}
        </div>
        {preview && onAnalyze && (
          <Button
            onClick={onAnalyze}
            disabled={isAnalyzing}
            className="w-full"
            data-testid="button-analyze"
          >
            {isAnalyzing ? "Analyzing..." : "Analyze Image"}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
