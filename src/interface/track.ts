export interface Track {
	id: string
	attributes: {
		title: string
		lyrics?: string
		attachments: Array<{
			url: string
		}>
	}
}
