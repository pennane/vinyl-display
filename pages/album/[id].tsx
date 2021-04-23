import React from 'react'
import { GetStaticPaths, GetStaticProps } from 'next'
import axios from 'axios'
import { Album, getAllVinylIds, getVinylById } from '../../lib/vinyls'
import Image from 'next/image'
import Layout from '../../components/layout'
import { useSession } from 'next-auth/client'

const fetcher = async (url) => {
    const res = await fetch(url)
    const data = await res.json()

    if (res.status !== 200) {
        throw new Error(data.message)
    }
    return data
}

export default function SeparatedPost({ album }: { album: Album }) {
    const [session, loading] = useSession()

    const durationToReadable = (duration: string) => {
        let time = parseInt(duration)
        let minutes = Math.floor(time / 60)
        let seconds = Math.floor(time - minutes * 60)
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    }
    const handleRequest = async ({ name, artist, album }) => {
        if (!session) return
        await axios.post('/api/request', { name, artist, album })
    }

    return (
        <Layout>
            <div className="album-container">
                <div className="album">
                    <div className="album-vinyl-container">
                        <div className={'vinyl-container show'}>
                            <div
                                className="vinyl"
                                style={{
                                    animation: 'spin 10s infinite linear',
                                    transform: 'perspective(200px)'
                                }}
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
                        </div>
                    </div>
                    <div className="info">
                        <h1>{album.name}</h1>
                        {album.artist && <h2>{album.artist}</h2>}
                        <h3>Kappaleet</h3>
                        {album.tracks.length !== 0 &&
                            album.tracks.map((track, i) => (
                                <div key={i} className="track">
                                    <span className="order">{i + 1}. </span>
                                    <span className="naming">
                                        {track.name} {!album.artist && track.artist && <>- {track.artist}</>}
                                    </span>
                                    <span className="vote">
                                        {session && (
                                            <button
                                                className="vote-button"
                                                onClick={() =>
                                                    handleRequest({
                                                        name: track.name,
                                                        album: album.name,
                                                        artist: track.artist
                                                    })
                                                }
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
    const paths = getAllVinylIds()
    return {
        paths,
        fallback: false
    }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
    const album = await getVinylById(params.id as string)
    return {
        props: {
            album
        }
    }
}
