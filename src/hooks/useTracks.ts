import { useEffect, useState } from "react"
import { getTracks } from "../api/api"
import type { Track } from "../interface/track"

export function useTracks() {
	const [tracks, setTracks] = useState<Track[] | null>(null)

	useEffect(() => {
		getTracks()
			.then(json => setTracks(json.data))
	}, [])

	return {
		tracks,
		refresh: () => {
			setTracks(null)
			getTracks()
				.then(json => setTracks(json.data))
		}
	}
}

