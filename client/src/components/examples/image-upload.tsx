import { ImageUpload } from "../image-upload";

export default function ImageUploadExample() {
  return (
    <div className="p-6 max-w-xl">
      <ImageUpload
        onImageSelect={(file) => console.log("Image selected:", file.name)}
        onAnalyze={() => console.log("Analyze clicked")}
        isAnalyzing={false}
      />
    </div>
  );
}
