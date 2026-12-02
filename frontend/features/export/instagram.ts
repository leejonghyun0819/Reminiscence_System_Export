import type { ExportOptions, ExportTextOverrides } from './types';

export const INSTAGRAM_PHOTO_LIMIT = 5;
export const INSTAGRAM_CAPTION_LIMIT = 2200;

function excerpt(value: string, limit: number): string {
    const text = Array.from(value.trim());
    if (text.length <= limit) return text.join('');
    return `${text.slice(0, limit - 1).join('').trimEnd()}…`;
}

export function instagramCoverTitle(title: string): string {
    return excerpt(title, 32);
}

export function defaultInstagramCaption(overrides: ExportTextOverrides): string {
    return [
        excerpt(overrides.title, 80),
        excerpt(overrides.remembered.trim() || overrides.sceneDescription, 280),
        excerpt(overrides.reflection, 200),
    ].filter(Boolean).join('\n\n');
}

export function instagramPhotoOptions(options: ExportOptions): ExportOptions {
    const selected = Array.from(new Set(options.selectedPhotoIds));
    const cover = options.coverPhotoId && selected.includes(options.coverPhotoId) ? options.coverPhotoId : selected[0];
    const ordered = cover ? [cover, ...selected.filter((id) => id !== cover)] : [];
    return {
        ...options,
        selectedPhotoIds: ordered.slice(0, INSTAGRAM_PHOTO_LIMIT),
        coverPhotoId: cover,
    };
}
