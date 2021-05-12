import { GetStaticProps } from 'next'
import { useSession } from 'next-auth/client'
import React, { useEffect, useState } from 'react'
import Layout from '../components/layout'
import RequestModal from '../components/requestmodal'
import useMediaQuery from '../lib/mediaquery'
import { durationToReadable } from '../lib/utils'
import { Track, getVinyls, Album } from '../lib/vinyls'

interface ListTrack extends Track {
    albumName: string
    albumArtist?: string | null
}

const ListHeading = ({
    ignore,
    sortBy,
    sortDirection,
    setSortDirection,
    title,
    name,
    updateSortBy
}: {
    ignore?: boolean
    sortBy: string
    sortDirection: number
    setSortDirection: any
    title: string
    name: string
    updateSortBy: any
}) => {
    let top

    if (process.browser) {
        top = document.querySelector<HTMLElement>('.topbar').offsetHeight
    }

    useEffect(() => {
        if (process.browser) {
            top = document.querySelector<HTMLElement>('.topbar').offsetHeight
        }
    }, [top, process.browser])

    if (ignore) {
        return <th style={{ top }} />
    }
    let active = sortBy === name

    return (
        <th
            style={{ top }}
            onClick={() => {
                if (active && sortDirection === 1) {
                    setSortDirection(() => sortDirection * -1)
                } else if (active && sortDirection === -1) {
                    updateSortBy('albumName')
                } else {
                    updateSortBy(name)
                }
            }}
        >
            {title}
            <div
                className={`sort-indicator ${active ? 'active' : ''} ${
                    sortDirection === -1 ? 'descending' : 'ascending'
                }`}
            >
                {sortDirection === -1 && <>&#8595;</>}
                {sortDirection === 1 && <>&#8593;</>}
            </div>
        </th>
    )
}

export default function Tracks({ tracks }: { tracks: ListTrack[] }) {
    const [width] = useMediaQuery()
    const [session, loading] = useSession()
    const [showModal, setShowModal] = useState(false)
    const [currentTrack, setCurrentTrack] = useState<ListTrack>()
    const [sortBy, setSortBy] = useState('albumName')
    const [sortDirection, setSortDirection] = useState<number>(1)

    const updateSortBy = (name) => {
        setSortBy(name)
        setSortDirection(1)
    }

    switch (sortBy) {
        case 'albumName':
            tracks.sort((a, b) => (a.albumName ? a.albumName.localeCompare(b.albumName) : -1))

            break

        case 'albumArtist':
            tracks.sort((a, b) => (a.albumArtist ? a.albumArtist.localeCompare(b.albumArtist) : -1))

            break
        case 'albumName':
            tracks.sort((a, b) => (a.albumName ? a.albumName.localeCompare(b.albumName) : -1))

            break

        case 'artist':
            tracks.sort((a, b) => {
                if (!b.artist && !b.albumArtist) {
                    return 1
                } else if (!a.artist && a.albumArtist) {
                    return a.albumArtist.localeCompare(b.artist || b.albumArtist)
                } else if (a.artist) {
                    return a.artist.localeCompare(b.artist || b.albumArtist)
                }
                return -1
            })

            break
        case 'name':
            tracks.sort((a, b) => (a.name ? a.name.localeCompare(b.name) : -1))

            break
        case 'duration':
            tracks.sort((a, b) => {
                if (!a.duration && !b.duration) {
                    return 0
                } else if (!a.duration) {
                    return -1
                } else if (!b.duration) {
                    return 1
                }

                return parseInt(a.duration) - parseInt(b.duration)
            })
            break
        default:
            break
    }

    if (sortDirection === -1) {
        tracks.reverse()
    }

    const showDuration = width > 800
    const showAlbumName = width > 990

    return (
        <Layout className="tracks">
            {showModal && (
                <RequestModal
                    album={{ name: currentTrack.albumName, artist: currentTrack.albumArtist }}
                    track={currentTrack}
                    setShowModal={setShowModal}
                />
            )}
            <div className="content">
                <main>
                    <table className="tracks-table">
                        <thead>
                            <tr>
                                <ListHeading
                                    title="Nimi"
                                    name="name"
                                    sortBy={sortBy}
                                    updateSortBy={updateSortBy}
                                    sortDirection={sortDirection}
                                    setSortDirection={setSortDirection}
                                />
                                <ListHeading
                                    title="Artisti"
                                    name="artist"
                                    sortBy={sortBy}
                                    updateSortBy={updateSortBy}
                                    sortDirection={sortDirection}
                                    setSortDirection={setSortDirection}
                                />

                                {showAlbumName && (
                                    <ListHeading
                                        title="Albumi"
                                        name="albumName"
                                        sortBy={sortBy}
                                        updateSortBy={updateSortBy}
                                        sortDirection={sortDirection}
                                        setSortDirection={setSortDirection}
                                    />
                                )}
                                {session && (
                                    <ListHeading
                                        ignore
                                        title="Pyydä"
                                        name="ask"
                                        sortBy={sortBy}
                                        updateSortBy={updateSortBy}
                                        sortDirection={sortDirection}
                                        setSortDirection={setSortDirection}
                                    />
                                )}
                                {showDuration && (
                                    <ListHeading
                                        title="Kesto"
                                        name="duration"
                                        sortBy={sortBy}
                                        updateSortBy={updateSortBy}
                                        sortDirection={sortDirection}
                                        setSortDirection={setSortDirection}
                                    />
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {tracks &&
                                tracks.map((track, i) => (
                                    <tr
                                        className="list-track"
                                        key={
                                            track.albumArtist
                                                ? `${track.albumArtist}-${track.albumName}-${track.name}`
                                                : `${track.albumName}-${track.name}`
                                        }
                                    >
                                        <td className="list-track-name" title={track.name}>
                                            {track.name}
                                        </td>
                                        <td
                                            className="list-track-artist"
                                            title={track.artist || track.albumArtist || ''}
                                        >
                                            {track.artist || track.albumArtist || ''}
                                        </td>
                                        {showAlbumName && (
                                            <td className="list-track-album" title={track.albumName || ''}>
                                                {track.albumName || ''}
                                            </td>
                                        )}
                                        {session && (
                                            <td>
                                                <button
                                                    className="request-button"
                                                    onClick={() => {
                                                        setShowModal(true)
                                                        setCurrentTrack(track)
                                                    }}
                                                >
                                                    Pyydä
                                                </button>
                                            </td>
                                        )}
                                        {showDuration && (
                                            <td className="list-track-duration">
                                                {track.duration ? durationToReadable(track.duration) : ''}
                                            </td>
                                        )}
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </main>
            </div>
        </Layout>
    )
}

export const getStaticProps: GetStaticProps = async () => {
    const albums = await getVinyls()
    const tracks = albums.flatMap((album) =>
        album.tracks.map((track) => {
            return { ...track, albumName: album.name, albumArtist: album.artist }
        })
    )

    return {
        props: {
            tracks
        }
    }
}
