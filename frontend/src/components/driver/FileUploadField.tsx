import { Upload, X } from "lucide-react";

type Props = {
  label: string;
  file: File | null;
  onChange: (file: File | null) => void;
  accept?: string;
};

export default function FileUploadBox({
  label,
  file,
  onChange,
  accept = "image/*,.pdf",
}: Props) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="flex items-center gap-3">
        <label className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg border border-gray-300 bg-white hover:bg-gray-50 cursor-pointer">
          <Upload className="w-4 h-4" />
          Choose File
          <input
            type="file"
            accept={accept}
            className="hidden"
            onChange={(e) => onChange(e.target.files?.[0] ?? null)}
          />
        </label>
        {file && (
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <span className="truncate max-w-[160px]">{file.name}</span>
            <button
              type="button"
              onClick={() => onChange(null)}
              className="text-red-500 hover:text-red-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
