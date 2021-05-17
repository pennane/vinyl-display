import axios from 'axios'
import { useSession } from 'next-auth/client'
import { useToasts } from 'react-toast-notifications'
import { useState } from 'react'
import { durationToReadable } from '../lib/utils'
import { Album, Track } from '../lib/vinyls'
import Image from 'next/image'

interface ReducedAlbum {
    name: string
    artist?: string
}

const RequestModal = ({
    album,
    track,
    setShowModal
}: {
    album: Album | ReducedAlbum
    track: Track
    setShowModal: any
}) => {
    const { addToast } = useToasts()

    const [session, loading] = useSession()
    const [handling, setHandling] = useState(false)
    const [open, setOpen] = useState(true)
    const [useNickname, setUseNickname] = useState<boolean>(false)
    const [customMessage, setCustomMessage] = useState<string>('')

    const handleRequest = async ({ name, artist, album, albumArtist, iteration = 0 }) => {
        if (!session || handling) return
        setHandling(true)
        setCustomMessage('')
        try {
            let requestObject = {
                name,
                artist,
                albumArtist,
                album,
                nickname: useNickname,
                message: customMessage.length > 1 ? customMessage : undefined
            }

            await axios.post('/api/request', requestObject)
        } catch (e: any) {
            if (iteration >= 3) {
                close()
                return
            }

            if (e.response?.status === 504) {
                setHandling(false)
                handleRequest({ name, artist, album, albumArtist, iteration: iteration + 1 })
                return
            }
            if (e.response?.status === 429) {
                setHandling(false)
                addToast('Voit pyytää 3 kappaletta puolessa tunnissa kahden minuutin välein.', {
                    appearance: 'error'
                })
                return
            }
            addToast(e.message || e, { appearance: 'error' })
            setHandling(false)
            close()
            return
        }

        addToast('Pyyntö lähetetty', { appearance: 'success', autoDismiss: true })
        setHandling(false)
        close()
    }

    const close = () => {
        setOpen(false)
        setShowModal(false)
        setHandling(false)
    }

    if (!open) return null
    return (
        <div className="request-modal">
            <div className="request-modal-content">
                <div className="top">
                    <h3>Musiikkipyyntö</h3>
                    <div className="close-request-modal-container">
                        <button className="close-request-modal" onClick={() => close()}>
                            ×
                        </button>
                    </div>
                </div>
                <div className="content">
                    <div className="info">
                        <div className="info-details">
                            <h2>{track.name}</h2>
                            {track.artist && <h3>{track.artist}</h3>}
                            {track.duration && <span className="duration">{durationToReadable(track.duration)}</span>}
                        </div>
                        <div className="cover-image">
                            <Image
                                alt={"Cover image for album '" + album.name + '"'}
                                src={
                                    album.artist
                                        ? `/vinyl/${album.artist.toLowerCase()}_${album.name.toLowerCase()}_0.jpg`
                                        : `/vinyl/${album.name.toLowerCase()}_0.jpg`
                                }
                                width="64"
                                height="64"
                            />
                        </div>
                    </div>
                    <div className="message">
                        <span>Vapaavalintainen viesti</span>
                        <textarea
                            value={customMessage}
                            onChange={(e) => setCustomMessage(e.target.value.slice(0, 200))}
                        ></textarea>
                    </div>
                    <div className="request">
                        <div className="show-nickname">
                            <span>Näytä nimimerkki</span>
                            <input
                                type="checkbox"
                                checked={useNickname}
                                onChange={(e) => (e.target.checked ? setUseNickname(true) : setUseNickname(false))}
                            />
                        </div>
                        <button
                            className="request-button"
                            onClick={() =>
                                handleRequest({
                                    name: track.name,
                                    album: album.name,
                                    artist: track.artist,
                                    albumArtist: album.artist
                                })
                            }
                        >
                            Lähetä pyyntö
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RequestModal
