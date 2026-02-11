export function getFormWidth(text: string, maxWidth: number): number {
	return Math.min(Math.max(text.length + 2, 12), maxWidth)
}

export function getFormHeight(text: string, maxWidth: number): number {
	return 6 + Math.floor(Math.max(text.length + 2, 12) / maxWidth)
}
