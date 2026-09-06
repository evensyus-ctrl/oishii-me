-- Optional post copy shown in the polaroid detail view.
-- Existing rows remain valid because both columns are nullable.
alter table public.photos
  add column if not exists message text,
  add column if not exists contact text;

comment on column public.photos.message is
  'Optional message written by the user when posting a photo.';

comment on column public.photos.contact is
  'Optional contact information intentionally shared with the canvas.';
