export const durationToReadable = (duration: string) => {
    let time = parseInt(duration)
    let minutes = Math.floor(time / 60)
    let seconds = Math.floor(time - minutes * 60)
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
