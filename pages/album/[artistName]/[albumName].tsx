import React, { useState } from 'react'
import { GetStaticPaths, GetStaticProps } from 'next'
import { Album, getAllVinylIds, getHasArtistVinylIds, getVinylById, Track } from '../../../lib/vinyls'
import Layout from '../../../components/layout'
import { useSession } from 'next-auth/client'
import RequestModal from '../../../components/requestmodal'
import StructVinyl from '../../../components/structvinyl'
import { durationToReadable } from '../../../lib/utils'

export default function SeparatedPost({ album }: { album: Album }) {
    const [session, loading] = useSession()
    const [showModal, setShowModal] = useState(false)
    const [currentTrack, setCurrentTrack] = useState<Track>()
    const [currentAlbum, setCurrentAlbum] = useState<Album>()

    return (
        <Layout>
            {showModal && <RequestModal album={currentAlbum} track={currentTrack} setShowModal={setShowModal} />}
            <div className="album-container">
                {/* {showModal && <RequestModal setShowModal={setShowModal} album={album} track={track}></RequestModal>} */}
                <div className="album">
                    <div className="album-vinyl-container">
                        <StructVinyl
                            album={album}
                            style={{
                                animation: 'spin 10s infinite linear',
                                transform: 'perspective(200px)'
                            }}
                        />
                    </div>
                    <div className="info">
                        <h1>{album.name}</h1>
                        {album.artist && <h2>{album.artist}</h2>}
                        <h3>Kappaleet</h3>
                        {album.tracks.length !== 0 &&
                            album.tracks.map((track: Track, i) => (
                                <div key={i} className="track">
                                    <span className="order">{i + 1}. </span>
                                    <span className="naming">
                                        {track.name} {!album.artist && track.artist && <>- {track.artist}</>}
                                    </span>
                                    <span className="request">
                                        {session && (
                                            <button
                                                className="request-button"
                                                onClick={() => {
                                                    setShowModal(true)
                                                    setCurrentAlbum(album)
                                                    setCurrentTrack(track)
                                                }}
                                            >
                                                Pyydä
                                            </button>
                                        )}

                                        {track.duration && (
                                            <span className="duration">{durationToReadable(track.duration)}</span>
                                        )}
                                    </span>
                                </div>
                            ))}
                        {album.tracks.length === 0 && <span>Tälle albumille ei ole vielä päivitetty kappaleita.</span>}
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export const getStaticPaths: GetStaticPaths = async () => {
    const paths = await getHasArtistVinylIds()
    return {
        paths,
        fallback: false
    }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
    if (Array.isArray(params.artistName)) params.artistName = params.artistName[0]
    if (Array.isArray(params.albumName)) params.albumName = params.albumName[0]
    const album = await getVinylById({
        albumName: params.albumName,
        artistName: params.artistName
    })

    if (!album) {
        return {
            redirect: {
                destination: '/',
                permanent: false
            }
        }
    }

    return {
        props: {
            album
        }
    }
}
