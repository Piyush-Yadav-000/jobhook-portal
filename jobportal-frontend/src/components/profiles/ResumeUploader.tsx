import React, { useState } from "react";
import { uploadResumeFile } from "../../services/applications";

export default function ResumeUploader({ onUpload }: { onUpload: (url: string) => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const resp = await uploadResumeFile(file);
      const url = resp.url || resp.data?.url;
      if (!url) throw new Error("Upload response missing URL");
      onUpload(url);
    } catch (e: any) {
      setError(e.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input type="file" accept=".pdf,.doc,.docx" onChange={e => setFile(e.target.files?.[0] ?? null)} disabled={loading} />
      <button onClick={handleUpload} disabled={loading || !file} className="ml-2 px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50">
        {loading ? "Uploading..." : "Upload"}
      </button>
      {error && <p className="text-red-600 mt-2">{error}</p>}
    </div>
  );
}
