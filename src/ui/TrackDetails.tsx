import type { Track } from "../interface/track";
import styles from "./TrackDetails.module.css"

interface TrackDetailsProps {
	selectedTrack: Track | null;
	isLoading: boolean;
}


export default function TrackDetails({ selectedTrack, isLoading }: TrackDetailsProps) {
	return (
		<div className={styles.track}>
			<h2>Details</h2>
			{isLoading ? 'Загрузка...'
				: selectedTrack === null ? 'Нет трека'
					: <div>
						<h3>{selectedTrack.attributes.title}</h3>
						<p>{selectedTrack.attributes.lyrics || 'Нет лирики'}</p>
					</div>}
		</div>
	);
}
