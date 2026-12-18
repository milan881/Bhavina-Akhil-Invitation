import { backgroundMusicSrc } from '@/assets/music'
import type { Music } from '@/types/wedding'

export const music: Music = {
  enabled: true,
  autoplay: true,
  loop: true,
  src: backgroundMusicSrc,
  title: 'Wedding Music',
  artist: undefined,
}
