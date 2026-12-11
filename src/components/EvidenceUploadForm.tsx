import { useId, useRef, useState, type FormEvent } from 'react';
import { z } from 'zod';
import { PostSchema, type Post } from '../types/post';

const UploadDraftSchema = z.object({
  username: z.string().trim().min(2, 'Reporter handle is required (min 2 chars)'),
  caption: z.string().trim().min(5, 'Evidence caption must be at least 5 characters'),
});

export interface EvidenceUploadFormProps {
  onSubmitFormData: (formData: FormData, previewPost: Post) => void;
}

const FALLBACK_EVIDENCE_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320"><rect width="640" height="320" fill="#0f172a"/><text x="32" y="160" fill="#f8fafc" font-family="sans-serif" font-size="22">Submitted Evidence Attachment</text></svg>'
  );

export function EvidenceUploadForm({ onSubmitFormData }: EvidenceUploadFormProps) {
  const usernameId = useId();
  const captionId = useId();
  const fileId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [username, setUsername] = useState('');
  const [caption, setCaption] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = UploadDraftSchema.safeParse({ username, caption });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Invalid evidence submission');
      return;
    }

    const formData = new FormData();
    formData.append('username', parsed.data.username);
    formData.append('caption', parsed.data.caption);
    if (selectedFile) {
      formData.append('image', selectedFile, selectedFile.name);
    }

    const previewPost = PostSchema.parse({
      _id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      authorUid: `uid-${parsed.data.username.toLowerCase().replace(/[^a-z0-9]/g, '') || 'reporter'}`,
      username: parsed.data.username,
      caption: parsed.data.caption,
      mediaUrl: FALLBACK_EVIDENCE_IMAGE,
      createdAt: new Date().toISOString(),
    });

    setError(null);
    onSubmitFormData(formData, previewPost);
    setCaption('');
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section className="upload-panel" aria-label="Submit new match evidence">
      <h2>Submit Evidence</h2>
      <form className="upload-form" onSubmit={handleSubmit} noValidate>
        <div className="field-group">
          <label htmlFor={usernameId}>Reporter Handle</label>
          <input
            id={usernameId}
            name="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. Himass, TanVuu, AnalystUIT"
            aria-invalid={error ? true : undefined}
          />
        </div>

        <div className="field-group">
          <label htmlFor={captionId}>Evidence Caption</label>
          <textarea
            id={captionId}
            name="caption"
            rows={2}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Describe timestamp, frame check, or match telemetry…"
            aria-invalid={error ? true : undefined}
          />
        </div>

        <div className="field-group">
          <label htmlFor={fileId}>Evidence Image (JPEG/PNG/WebP)</label>
          <input
            ref={fileInputRef}
            id={fileId}
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
          />
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="primary-btn">
          Publish Evidence
        </button>
      </form>
    </section>
  );
}
