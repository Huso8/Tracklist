import type { Track } from "../interface/track"
import TrackItem from "./TrackItem"
import { useTracks } from "../hooks/useTracks";
import styles from "./TrackList.module.css"

interface TrackListProps {
	selectedTrack: Track | null;
	setSelectedTrack: (track: Track | null) => void;
	setIsLoadingTrack: (loading: boolean) => void;
}

export default function TrackList({
	selectedTrack, setSelectedTrack, setIsLoadingTrack
}: TrackListProps) {

	const { tracks, refresh } = useTracks()

	if (tracks === null) return <div>Loading...</div>

	if (tracks.length === 0) return <div>No tracks</div>

	return (
		<div>
			<button onClick={() => refresh()}>Обновить список</button>
			<ul className={styles.tracks}>
				{
					tracks.map(track => (
						<TrackItem key={track.id} track={track}
							selectedTrack={selectedTrack}
							setSelectedTrack={setSelectedTrack}
							setIsLoadingTrack={setIsLoadingTrack} />
					))
				}
			</ul>
		</div>
	)
}


