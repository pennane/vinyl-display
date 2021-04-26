import React, { useRef, useState } from 'react'
import useMousePosition from '../lib/mouseposition'
import { Album } from '../lib/vinyls'
import Link from 'next/link'
import StructVinyl from './structvinyl'

const Vinyl = ({
    album,
    index,
    openIndex,
    setOpenIndex
}: {
    album: Album
    index: number
    openIndex: number | null
    setOpenIndex: any
}) => {
    const showBackside = index === openIndex
    const [loading, setLoading] = useState(false)

    const ref = useRef(null)
    const { x, y } = useMousePosition(ref)

    return (
        <div className="vinyl-complex" ref={ref}>
            {loading && <div className="loading" />}
            <StructVinyl
                onClick={() => setOpenIndex(showBackside ? null : index)}
                album={album}
                show={showBackside}
                style={
                    showBackside
                        ? {
                              transform: `perspective(200px) rotateX(${y * 5 * -1}deg) rotateY(${x * 5 + 180}deg)`
                          }
                        : {
                              transform: `perspective(200px) rotateX(${y * 5 * -1}deg) rotateY(${x * 5}deg)`
                          }
                }
            />
            {showBackside && (
                <div className="vinyl-hover">
                    <div>
                        {' '}
                        <h2>{album.name}</h2>
                        {album.artist && <h3>{album.artist}</h3>}
                    </div>
                    <div className="vinyl-link-container">
                        <Link
                            href={
                                album.artist
                                    ? '/album/' + album.artist.toLowerCase() + '/' + album.name.toLowerCase()
                                    : '/album/' + album.name.toLowerCase()
                            }
                        >
                            <button onClick={() => setLoading(true)} className="link">
                                Avaa
                            </button>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Vinyl
