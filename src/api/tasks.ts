import { api } from './client';
import type { Task, TaskSubmission } from '../types';

export interface InstagramPublishStatus {
  /** Publishing switched on by the platform (Meta App Review approved). */
  enabled: boolean;
  is_instagram_task: boolean;
  /** Instagram connected through the official login. */
  connected: boolean;
  /** Connected with the posting permission. */
  can_publish: boolean;
  account: string | null;
  connection_health: 'connected' | 'expiring' | 'expired' | 'manual' | null;
  monitor_every_hours: number;
}

export const tasksApi = {
  list: (params?: Record<string, unknown>) => api.get('/tasks', { params }).then((r) => r.data as { success: boolean; message?: string; data: Task[]; meta?: unknown }),
  get: (id: number | string) => api.get(`/tasks/${id}`).then((r) => r.data as { success: boolean; data: Task }),
  start: (id: number | string) => api.post(`/tasks/${id}/start`).then((r) => r.data),
  /** The post text this contributor copies (their own version in auto mode). Requires a started task. */
  content: (id: number | string) =>
    api.get(`/tasks/${id}/content`).then((r) => r.data as {
      success: boolean;
      message?: string;
      data: { mode: 'manual' | 'auto' | null; content: string | null; personal?: boolean; image_url?: string | null };
    }),
  submit: (id: number | string, payload: { proof_url?: string; proof_screenshot?: string | null; text_answer?: string; note?: string }) =>
    api.post(`/tasks/${id}/submit`, payload).then((r) => r.data),
  /** Can this contributor post this task to Instagram from eBizEarn? */
  instagramStatus: (id: number | string) =>
    api.get(`/tasks/${id}/instagram`).then((r) => r.data as { success: boolean; data: InstagramPublishStatus }),
  /**
   * Publish on the contributor's Instagram through the official API; the post
   * becomes the proof automatically. Videos can take a while to process.
   */
  publishInstagram: (
    id: number | string,
    input: { caption: string; mediaIds: number[]; includeContentImage: boolean; files: File[] },
    onProgress?: (percent: number) => void,
  ) => {
    const form = new FormData();
    form.append('caption', input.caption);
    input.mediaIds.forEach((m) => form.append('media_ids[]', String(m)));
    form.append('include_content_image', input.includeContentImage ? '1' : '0');
    input.files.forEach((f) => form.append('files[]', f));
    return api
      .post(`/tasks/${id}/instagram/publish`, form, {
        timeout: 240_000,
        onUploadProgress: (e) => onProgress?.(e.total ? Math.round((e.loaded / e.total) * 100) : 0),
      })
      .then((r) => r.data as {
        success: boolean;
        message?: string;
        data: { post: { id: string; permalink: string | null; timestamp: string | null }; submission: TaskSubmission };
      });
  },
  /** Resubmit proof for an ACTION_REQUIRED submission. Returns the updated
   *  submission (same shape as submit). 404s until the backend deploys it —
   *  callers must surface that error honestly, never fake success. */
  resubmit: (id: number | string, payload: { proof_url?: string; proof_screenshot?: string | null; text_answer?: string; note?: string }) =>
    api.post(`/tasks/${id}/resubmit`, payload).then((r) => r.data),
  contributorDashboard: () => api.get('/contributor/dashboard').then((r) => r.data),
  myTasks: (params?: { status?: string }) =>
    api.get('/contributor/my-tasks', { params }).then((r) => r.data as { success: boolean; data: TaskSubmission[]; meta?: unknown }),
  /** GET /contributor/referrals — referral code/link, per-level stats, earnings. Backend shape (source of truth):
   *  data: { referral_code, referral_link, levels, total_referred, by_level: { [level]: { total, rewarded, reward_cents, ... } }, total_earned_cents, referrals: [...] } */
  referrals: () =>
    api.get('/contributor/referrals').then((r) => r.data as {
      success: boolean;
      data: {
        referral_code: string;
        referral_link: string;
        levels: number;
        total_referred: number;
        by_level: Record<number, { total: number; rewarded: number; reward_cents: number; reward_mode?: string; reward_description?: string }>;
        total_earned_cents: number;
        referrals: Array<{
          id: number;
          level: number;
          status: string;
          reward_cents: number;
          qualified_at?: string | null;
          referred_user?: { id: number; name: string; joined_at: string } | null;
        }>;
      };
    }),
};
