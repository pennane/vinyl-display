import React, { useRef } from 'react'
import useMousePosition from '../lib/mouseposition'
import { Album } from '../lib/vinyls'
import Image from 'next/image'
import Link from 'next/link'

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
                onClick={() => setOpenIndex(showBackside ? null : index)}
            >
                {album.artist && (
                    <>
                        <div className="front face">
                            <Image
                                alt={"Cover image for album '" + album.name + '"'}
                                src={`/vinyl/${album.artist}_${album.name}_0.jpg`}
                                width="200"
                                height="200"
                            />
                        </div>
                        <div className="back face">
                            <Image
                                alt={"Back cover for album '" + album.name + '"'}
                                src={`/vinyl/${album.artist}_${album.name}_1.jpg`}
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
                                src={`/vinyl/${album.name}_0.jpg`}
                                width="200"
                                height="200"
                            />
                        </div>
                        <div className="back face">
                            <Image
                                alt={"Back cover for album '" + album.name + '"'}
                                src={`/vinyl/${album.name}_1.jpg`}
                                width="200"
                                height="200"
                            />
                        </div>
                    </>
                )}
            </div>
            {showBackside && (
                <div className="vinyl-hover">
                    <div>
                        {' '}
                        <h2>{album.name}</h2>
                        {album.artist && <h3>{album.artist}</h3>}
                    </div>
                    <div>
                        <button className="link">
                            <Link
                                href={
                                    album.artist
                                        ? '/album/' + album.artist + ' - ' + album.name
                                        : '/album/' + album.name
                                }
                            >
                                Avaa
                            </Link>
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Vinyl
