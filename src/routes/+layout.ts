import { browser } from '$app/env'
import type { Track } from '#lib/api/types/index.ts'
import { initAudioEngine } from '#lib/audio.ts'
import defaultCoverUrl from '#lib/assets/default.svg?url'

export const load = async ({ data }) => {
	if (!browser) return

	localStorage.removeItem('lastBlogPost')

	const tracks = data.tracks.map<Track>((track) => ({
		...track,
		coverUrl: track.coverUrl ?? defaultCoverUrl,
	}))

	// restore the last selected track
	const storedTrackIndex = localStorage.getItem('currentTrackIndex')
	const currentTrackIndex = storedTrackIndex ? parseInt(storedTrackIndex) : tracks.length - 1

	initAudioEngine(tracks, currentTrackIndex)

	return { tracks }
}
