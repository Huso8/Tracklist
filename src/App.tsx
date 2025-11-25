import { Header, TrackDetails, TrackList } from "./ui"
import { useSelectedTrack } from "./hooks/useSelectedTrack"



function App() {

	const { handleReset, selectedTrack, setSelectedTrack,
		setIsLoadingTrack, isLoadingTrack } = useSelectedTrack()

	return (
		<div>
			<Header onReset={handleReset} />
			<div style={{ display: 'flex', gap: '30px' }}>
				<TrackList
					selectedTrack={selectedTrack}
					setSelectedTrack={setSelectedTrack}
					setIsLoadingTrack={setIsLoadingTrack}
				/>
				<TrackDetails
					selectedTrack={selectedTrack}
					isLoading={isLoadingTrack}
				/>
			</div>
		</div>
	)
}

export default App
