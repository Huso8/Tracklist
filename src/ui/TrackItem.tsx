import { getTrack } from "../api/api";
import type { Track } from "../interface/track"
import styles from "./TrackList.module.css"
import clsx from "clsx"

interface TrackItemProps {
	track: Track;
	selectedTrack: Track | null;
	setSelectedTrack: (track: Track | null) => void;
	setIsLoadingTrack: (loading: boolean) => void;
}

export default function TrackItem({
	track, selectedTrack, setSelectedTrack, setIsLoadingTrack
}: TrackItemProps) {

	const bordColor = clsx({
		[styles.track]: true,
		[styles.selected]: selectedTrack
	})

	return (
		<li className={bordColor} key={track.id}>
			<div onClick={() => {
				setIsLoadingTrack(true)

				getTrack(track.id)
					.then(json => {
						setSelectedTrack(json.data)
						setIsLoadingTrack(false)
					})
			}}>
				{track.attributes.title}
			</div>
			<audio src={track.attributes.attachments[0].url} controls />
		</li>
	)
}