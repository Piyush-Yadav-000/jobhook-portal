import React, { useState } from "react";
import { uploadProfilePicture } from "../../services/user";

export default function ProfilePictureUploader({ onUpload }: { onUpload: (url: string) => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleUpload() {
    if (!file) return;
    setLoading(true);
    const resp = await uploadProfilePicture(file);
    onUpload(resp.data.url); // Assuming backend returns uploaded URL as `url`
    setLoading(false);
  }

  return (
    <div>
      <input type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] || null)} />
      <button
        className="ml-2 py-1 px-3 bg-green-600 rounded text-white hover:bg-green-700"
        onClick={handleUpload}
        disabled={loading || !file}
      >Upload</button>
    </div>
  );
}
