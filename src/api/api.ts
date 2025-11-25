import type { Track } from "../interface/track";

type TrackResponse = {
	data: Track;
};

export const getTrack = (trackId: string): Promise<TrackResponse> => {
	return fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks/' + trackId, {
		headers: {
			'api-key': '4d5b8605-e105-47f3-865a-460cfe2d16d2'
		}
	})
		.then(res => res.json());
};

type TracksResponse = {
	data: Track[];
};

export const getTracks = (): Promise<TracksResponse> => {
	return fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks', {
		headers: {
			'api-key': '4d5b8605-e105-47f3-865a-460cfe2d16d2'
		}
	})
		.then(res => res.json());
};