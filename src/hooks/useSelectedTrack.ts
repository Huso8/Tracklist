import { useState } from "react"
import type { Track } from "../interface/track"

export function useSelectedTrack() {
	const [selectedTrack, setSelectedTrack] = useState<Track | null>(null)
	const [isLoadingTrack, setIsLoadingTrack] = useState(false)

	const handleReset = () => {
		setSelectedTrack(null)
		setIsLoadingTrack(false)
	}

	return {
		selectedTrack,
		setSelectedTrack,
		isLoadingTrack,
		setIsLoadingTrack,
		handleReset
	}
}