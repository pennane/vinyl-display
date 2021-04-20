import { useRef, useState } from 'react'
import useMousePosition from '../lib/mouseposition'
import { Album } from '../lib/vinyls'
import Image from 'next/image'

const Vinyl = ({ album }: { album: Album }) => {
    const [showBackside, setShowBackside] = useState(false)

    const ref = useRef(null)
    const { x, y } = useMousePosition(ref)

    return (
        <div className={showBackside ? 'vinyl-container show' : 'vinyl-container'} ref={ref}>
            <div
                style={
                    showBackside
                        ? {
                              transform: `perspective(200px) rotateX(${y * 5 * -1}deg) rotateY(${x * 5 + 180}deg)`
                          }
                        : {
                              transform: `perspective(200px) rotateX(${y * 5 * -1}deg) rotateY(${x * 5}deg)`
                          }
                }
                className={showBackside ? 'vinyl show' : 'vinyl'}
                onClick={() => setShowBackside((value) => !value)}
            >
                {album.artist && (
                    <>
                        <Image
                            className="front face"
                            src={`/vinyl/${album.artist}_${album.name}_0.jpg`}
                            width="200"
                            height="200"
                        />
                        <Image
                            className="back face"
                            src={`/vinyl/${album.artist}_${album.name}_1.jpg`}
                            width="200"
                            height="200"
                        />
                    </>
                )}
                {!album.artist && (
                    <>
                        <img className="front face" src={`/vinyl/${album.name}_0.jpg`} width="200" height="200" />
                        <img className="back face" src={`/vinyl/${album.name}_1.jpg`} width="200" height="200" />
                    </>
                )}
            </div>
        </div>
    )
}

export default Vinyl
