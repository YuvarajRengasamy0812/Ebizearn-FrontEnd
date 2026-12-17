import React from 'react';
import { CheckCircle2, CloudOff, PencilLine, Trash2 } from 'lucide-react';
import type { PostStatus } from '../../types';
import { timeAgo } from '../../utils/notificationText';

const VIEW: Record<PostStatus, { label: string; cls: string; icon: React.ElementType; hint: string }> = {
  live: {
    label: 'Post live',
    cls: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30',
    icon: CheckCircle2,
    hint: 'The Instagram post is up.',
  },
  edited: {
    label: 'Post edited',
    cls: 'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30',
    icon: PencilLine,
    hint: 'The caption was changed after posting.',
  },
  deleted: {
    label: 'Post deleted',
    cls: 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-500/15 dark:text-red-300 dark:ring-red-500/30',
    icon: Trash2,
    hint: 'The post was deleted or archived on Instagram.',
  },
  unreachable: {
    label: 'Check delayed',
    cls: 'bg-gray-100 text-gray-600 ring-gray-200 dark:bg-white/10 dark:text-gray-300 dark:ring-white/15',
    icon: CloudOff,
    hint: 'We could not read the post — we keep trying.',
  },
};

/**
 * What the 6-hourly Instagram check last found, with when it last looked.
 * Renders nothing for tasks that are not watched.
 */
export const PostStatusBadge: React.FC<{
  status?: PostStatus | null;
  lastCheckedAt?: string | null;
  postUrl?: string | null;
  compact?: boolean;
}> = ({ status, lastCheckedAt, postUrl, compact }) => {
  if (!status || !VIEW[status]) return null;
  const v = VIEW[status];
  const Icon = v.icon;
  const title = `${v.hint}${lastCheckedAt ? ` Last checked ${timeAgo(lastCheckedAt)}.` : ''}`;
  const badge = (
    <span title={title} className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ring-1 ${v.cls}`}>
      <Icon className="w-3 h-3" />
      {v.label}
      {!compact && lastCheckedAt && <span className="font-medium opacity-70">· checked {timeAgo(lastCheckedAt)}</span>}
    </span>
  );
  return postUrl && status !== 'deleted' ? (
    <a href={postUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
      {badge}
    </a>
  ) : (
    badge
  );
};
