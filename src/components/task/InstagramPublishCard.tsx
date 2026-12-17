import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Film, ImagePlus, Loader2, Send, ShieldCheck, X } from 'lucide-react';
import { PlatformBrandIcon } from '../common/PlatformBrandIcon';
import { tasksApi, getApiError } from '../../api';
import type { InstagramPublishStatus } from '../../api/tasks';
import type { Campaign, TaskSubmission } from '../../types';

type Media = NonNullable<Campaign['media']>[number];

const MAX_ITEMS = 10;
const MAX_CAPTION = 2200;
const MAX_HASHTAGS = 30;
const MAX_PHOTO_MB = 8;
const MAX_VIDEO_MB = 100;

/**
 * Task page: "Post to Instagram". The contributor keeps or edits the caption,
 * picks the campaign photos / videos (or adds their own) and eBizEarn
 * publishes the post on their connected Instagram professional account.
 * The post's link becomes the proof automatically; the business and the
 * eBizEarn team are told, and the post is checked every few hours until the
 * end of the task duration.
 *
 * Hidden when the platform has not switched publishing on.
 */
export const InstagramPublishCard: React.FC<{
  taskKey: string;
  caption: string | null;
  contentImageUrl: string | null;
  media: Media[];
  onPublished: (submission: TaskSubmission, permalink: string | null) => void;
}> = ({ taskKey, caption, contentImageUrl, media, onPublished }) => {
  const [status, setStatus] = useState<InstagramPublishStatus | null>(null);
  const [text, setText] = useState('');
  const [touched, setTouched] = useState(false);
  const [useContentImage, setUseContentImage] = useState(false);
  const [mediaIds, setMediaIds] = useState<number[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let alive = true;
    tasksApi
      .instagramStatus(taskKey)
      .then((res) => alive && setStatus(res.data))
      .catch(() => alive && setStatus(null));
    return () => {
      alive = false;
    };
  }, [taskKey]);

  // Pre-fill the caption with the campaign text until the contributor edits it.
  useEffect(() => {
    if (!touched && caption) setText(caption);
  }, [caption, touched]);

  // Default selection (once): the campaign's post image, else its first photo.
  const defaulted = useRef(false);
  useEffect(() => {
    if (defaulted.current) return;
    const firstPhoto = media.find((m) => m.type === 'image');
    if (contentImageUrl) setUseContentImage(true);
    else if (firstPhoto) setMediaIds([firstPhoto.id]);
    else return;
    defaulted.current = true;
  }, [contentImageUrl, media]);

  const previews = useMemo(() => files.map((f) => ({ file: f, url: URL.createObjectURL(f) })), [files]);
  useEffect(() => () => previews.forEach((p) => URL.revokeObjectURL(p.url)), [previews]);

  if (!status || !status.enabled || !status.is_instagram_task) return null;

  const count = (useContentImage ? 1 : 0) + mediaIds.length + files.length;
  const hashtags = (text.match(/(^|\s)#[\p{L}\p{N}_]+/gu) || []).length;

  const toggleMedia = (id: number) => {
    setMediaIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : count >= MAX_ITEMS ? ids : [...ids, id]));
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    setError(null);
    const next: File[] = [];
    for (const f of Array.from(list)) {
      const isVideo = f.type.startsWith('video/');
      if (!/^(image\/(jpeg|png|webp)|video\/(mp4|quicktime))$/.test(f.type)) {
        setError(`${f.name}: use a JPG, PNG, MP4 or MOV file.`);
        continue;
      }
      if (f.size > (isVideo ? MAX_VIDEO_MB : MAX_PHOTO_MB) * 1024 * 1024) {
        setError(`${f.name}: ${isVideo ? 'videos' : 'photos'} must be ${isVideo ? MAX_VIDEO_MB : MAX_PHOTO_MB} MB or smaller.`);
        continue;
      }
      next.push(f);
    }
    setFiles((cur) => [...cur, ...next].slice(0, Math.max(0, MAX_ITEMS - (useContentImage ? 1 : 0) - mediaIds.length)));
    if (fileInput.current) fileInput.current.value = '';
  };

  const publish = async () => {
    setError(null);
    if (!text.trim()) return setError('Write a caption.');
    if (text.length > MAX_CAPTION) return setError(`Instagram captions are limited to ${MAX_CAPTION} characters.`);
    if (hashtags > MAX_HASHTAGS) return setError(`Instagram allows at most ${MAX_HASHTAGS} hashtags.`);
    if (count === 0) return setError('Choose at least one photo or video.');
    if (count > MAX_ITEMS) return setError(`Instagram allows at most ${MAX_ITEMS} photos or videos in one post.`);

    setBusy(true);
    setProgress(0);
    try {
      const res = await tasksApi.publishInstagram(
        taskKey,
        { caption: text.trim(), mediaIds, includeContentImage: useContentImage, files },
        setProgress,
      );
      onPublished(res.data.submission, res.data.post.permalink);
    } catch (err) {
      setError(getApiError(err, 'Instagram did not publish the post. Please try again.'));
    } finally {
      setBusy(false);
    }
  };

  const shell = 'rounded-2xl border border-pink-300/40 dark:border-pink-500/30 bg-gradient-to-br from-pink-500/5 via-fuchsia-500/5 to-amber-500/5 p-4 space-y-3 text-left';
  const heading = (
    <p className="text-[11px] font-black uppercase tracking-wider text-pink-600 dark:text-pink-300 flex items-center gap-1.5">
      <PlatformBrandIcon platform="instagram" className="w-3.5 h-3.5 shrink-0" /> Post to Instagram from here
    </p>
  );

  // Not connected with the posting permission yet.
  if (!status.can_publish) {
    return (
      <div className={shell}>
        {heading}
        <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
          {status.connected && status.connection_health === 'expired'
            ? 'Your Instagram connection expired. Reconnect it to post this task in one tap.'
            : status.connected
              ? 'Reconnect Instagram and allow posting to publish this task in one tap — no screenshot needed.'
              : 'Connect your Instagram professional (Business or Creator) account to publish this task in one tap — no screenshot needed.'}
        </p>
        <Link
          to="/app/profile?tab=socials"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs font-black"
        >
          <PlatformBrandIcon platform="instagram" className="w-3.5 h-3.5" monochrome /> {status.connected ? 'Reconnect Instagram' : 'Connect Instagram'}
        </Link>
        <p className="text-[10px] text-gray-400 dark:text-gray-500">Or post it yourself and submit the proof below.</p>
      </div>
    );
  }

  const thumb = 'relative w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 bg-white dark:bg-black/30';
  const selectedCls = 'border-pink-500 ring-2 ring-pink-500/30';
  const idleCls = 'border-gray-200 dark:border-white/10 opacity-70 hover:opacity-100';

  return (
    <div className={shell}>
      <div className="flex items-start justify-between gap-2">
        {heading}
        {status.account && <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 truncate">@{status.account}</span>}
      </div>

      <div>
        <textarea
          value={text}
          onChange={(e) => {
            setTouched(true);
            setText(e.target.value);
          }}
          rows={5}
          maxLength={MAX_CAPTION + 200}
          disabled={busy}
          placeholder="Caption"
          className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0C1322] p-3 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-pink-500/40"
        />
        <div className="flex justify-between text-[10px] text-gray-400 dark:text-gray-500 mt-1">
          <span className={hashtags > MAX_HASHTAGS ? 'text-red-500 font-bold' : ''}>
            {hashtags}/{MAX_HASHTAGS} hashtags
          </span>
          <span className={text.length > MAX_CAPTION ? 'text-red-500 font-bold' : ''}>
            {text.length}/{MAX_CAPTION}
          </span>
        </div>
        {caption && touched && text.trim() !== caption.trim() && (
          <p className="text-[10px] text-amber-600 dark:text-amber-300 mt-1">
            Keep the campaign's words and hashtags — the post is checked against them.{' '}
            <button type="button" className="underline font-bold" onClick={() => { setText(caption); setTouched(false); }}>
              Restore
            </button>
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <p className="text-[10px] font-bold uppercase text-gray-500 dark:text-gray-400">
          Photos & videos <span className="font-medium normal-case">({count}/{MAX_ITEMS} · 2 or more make a carousel)</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {contentImageUrl && (
            <button type="button" disabled={busy} onClick={() => setUseContentImage((v) => !v)} className={`${thumb} ${useContentImage ? selectedCls : idleCls}`}>
              <img src={contentImageUrl} alt="Campaign post image" className="w-full h-full object-cover" />
              {useContentImage && <Check className="absolute top-1 right-1 w-4 h-4 p-0.5 rounded-full bg-pink-600 text-white" />}
            </button>
          )}
          {media.map((m) => {
            const on = mediaIds.includes(m.id);
            return (
              <button key={m.id} type="button" disabled={busy} onClick={() => toggleMedia(m.id)} className={`${thumb} ${on ? selectedCls : idleCls}`}>
                {m.type === 'video' ? (
                  <span className="w-full h-full flex items-center justify-center bg-gray-900 text-white">
                    <Film className="w-5 h-5" />
                  </span>
                ) : (
                  <img src={m.url} alt={m.original_name ?? 'Campaign photo'} className="w-full h-full object-cover" />
                )}
                {on && <Check className="absolute top-1 right-1 w-4 h-4 p-0.5 rounded-full bg-pink-600 text-white" />}
              </button>
            );
          })}
          {previews.map((p, i) => (
            <div key={p.url} className={`${thumb} ${selectedCls}`}>
              {p.file.type.startsWith('video/') ? (
                <span className="w-full h-full flex items-center justify-center bg-gray-900 text-white">
                  <Film className="w-5 h-5" />
                </span>
              ) : (
                <img src={p.url} alt={p.file.name} className="w-full h-full object-cover" />
              )}
              <button
                type="button"
                disabled={busy}
                aria-label={`Remove ${p.file.name}`}
                onClick={() => setFiles((cur) => cur.filter((_, j) => j !== i))}
                className="absolute top-1 right-1 w-4 h-4 rounded-full bg-black/70 text-white flex items-center justify-center"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          {count < MAX_ITEMS && (
            <button
              type="button"
              disabled={busy}
              onClick={() => fileInput.current?.click()}
              className={`${thumb} border-dashed border-gray-300 dark:border-white/20 flex flex-col items-center justify-center text-gray-400 hover:text-pink-600`}
            >
              <ImagePlus className="w-5 h-5" />
              <span className="text-[9px] font-bold">Add</span>
            </button>
          )}
          <input
            ref={fileInput}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime"
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>
      </div>

      {error && (
        <div className="p-2.5 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 text-xs rounded-xl" role="alert">
          {error}
        </div>
      )}

      <button
        type="button"
        onClick={publish}
        disabled={busy || count === 0}
        className="w-full py-3 rounded-2xl font-black text-sm text-white bg-gradient-to-r from-pink-600 via-fuchsia-600 to-amber-500 hover:opacity-95 disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg shadow-pink-500/20"
      >
        {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        <span>
          {!busy ? 'Post to Instagram' : progress < 100 && files.length > 0 ? `Uploading… ${progress}%` : 'Publishing on Instagram…'}
        </span>
      </button>

      <p className="text-[10px] text-gray-500 dark:text-gray-400 flex items-start gap-1.5 leading-relaxed">
        <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-px text-emerald-500" />
        <span>
          The post's link is submitted as your proof automatically. Keep it up for the whole task duration — we check it every{' '}
          {status.monitor_every_hours} hours, and the business is told if it is edited or deleted.
        </span>
      </p>
    </div>
  );
};
