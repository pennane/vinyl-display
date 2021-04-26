import { Album } from '../lib/vinyls'
import Image from 'next/image'
import { CSSProperties } from 'react'

const StructVinyl = ({
    album,
    style,
    show,
    onClick,
    ref
}: {
    album: Album
    style?: CSSProperties
    show?: boolean
    onClick?: any
    ref?: any
}) => {
    return (
        <div ref={ref} className={`vinyl-container ${show ? 'show' : ''}`}>
            <div className="vinyl" style={style} onClick={onClick}>
                {album.artist && (
                    <>
                        <div className="front face">
                            <Image
                                alt={"Cover image for album '" + album.name + '"'}
                                src={`/vinyl/${album.artist.toLowerCase()}_${album.name.toLowerCase()}_0.jpg`}
                                width="200"
                                height="200"
                            />
                        </div>
                        <div className="back face">
                            <Image
                                alt={"Back cover for album '" + album.name + '"'}
                                src={`/vinyl/${album.artist.toLowerCase()}_${album.name.toLowerCase()}_1.jpg`}
                                width="200"
                                height="200"
                            />
                        </div>
                    </>
                )}
                {!album.artist && (
                    <>
                        <div className="front face">
                            <Image
                                alt={"Cover image for album '" + album.name + '"'}
                                src={`/vinyl/${album.name.toLowerCase()}_0.jpg`}
                                width="200"
                                height="200"
                            />
                        </div>
                        <div className="back face">
                            <Image
                                alt={"Back cover for album '" + album.name + '"'}
                                src={`/vinyl/${album.name.toLowerCase()}_1.jpg`}
                                width="200"
                                height="200"
                            />
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default StructVinyl
