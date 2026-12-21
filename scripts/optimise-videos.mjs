/**
 * Turns full-size clips in assets-original/videos into light, seamless loops in public/videos.
 * Run with: npm run videos (needs ffmpeg installed)
 *
 * The last moments dissolve into the first, so the loop has no visible jump.
 * Each clip also gets a still of its opening frame to show while it loads.
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, statSync } from 'node:fs'

const FADE = 1.2
/** crop is ffmpeg's width:height:x:y, matched to how the clip is framed on the page. */
const CLIPS = [
  { name: 'hero-loop', crop: '720:900:0:195' },
  { name: 'pour-ganache', crop: '720:900:0:190' },
]

mkdirSync('public/videos', { recursive: true })
const run = (cmd, args) => execFileSync(cmd, args, { encoding: 'utf8' })

for (const { name, crop } of CLIPS) {
  const input = `assets-original/videos/${name}.mp4`
  const video = `public/videos/${name}.mp4`
  const still = `public/videos/${name}.jpg`
  const length = Number(run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=duration', '-of', 'csv=p=0', input]))
  const filter = [
    `[0:v]crop=${crop},fps=24,split[a][b]`,
    `[a]trim=${FADE},setpts=PTS-STARTPTS[main]`,
    `[b]trim=0:${FADE},setpts=PTS-STARTPTS[start]`,
    `[main][start]xfade=duration=${FADE}:offset=${(length - FADE * 2).toFixed(3)},format=yuv420p[out]`,
  ].join(';')

  run('ffmpeg', ['-v', 'error', '-y', '-i', input, '-filter_complex', filter, '-map', '[out]', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-movflags', '+faststart', video])
  run('ffmpeg', ['-v', 'error', '-y', '-i', video, '-frames:v', '1', '-q:v', '4', still])
  const kb = (file) => `${Math.round(statSync(file).size / 1024)} KB`
  console.log(`${name}: ${kb(input)} → ${kb(video)}, still ${kb(still)}`)
}
