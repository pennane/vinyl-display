import fs from 'fs/promises'
import fsSync from 'fs'

export type Track = {
    name: string
    artist?: string
    duration?: string
}

export type Album = {
    name: string
    artist?: string | null
    tracks: Track[]
    year: number | undefined
    ignore?: boolean
    favorite?: boolean
}

export async function getVinyls() {
    const raw = await fs.readFile('./data/albums.json', { encoding: 'utf8' })
    let albums: Album[] = JSON.parse(raw)

    albums = albums.sort((a, b) => {
        if (a.artist) {
            return a.artist.concat(a.name).localeCompare(b.artist ? b.artist.concat(b.name) : b.name)
        }
        return a.name.localeCompare(b.artist ? b.artist.concat(b.name) : b.name)
    })

    return albums
}

export async function getAllVinylIds() {
    const raw = await fs.readFile('./data/albums.json', { encoding: 'utf8' })
    let albums: Album[] = JSON.parse(raw)
    return albums.map((album) => {
        return {
            params: {
                artistName: album.artist ? album.artist.toLowerCase() : undefined,
                albumName: album.name.toLowerCase()
            }
        }
    })
}

export async function getAlbumOnlyVinylIds() {
    const all = await getAllVinylIds()
    return all
        .filter((param) => !param.params.artistName)
        .map((param) => {
            return { params: { artistName: param.params.albumName } }
        })
}

export async function getHasArtistVinylIds() {
    const all = await getAllVinylIds()
    return all.filter((param) => param.params.artistName)
}

export async function getVinylById({
    artistName,
    albumName
}: {
    artistName?: string | string[]
    albumName: string | string[]
}): Promise<Album | null> {
    const albums = await getVinyls()
    let album: Album = artistName
        ? albums.find((a) => a.artist && a.artist.toLowerCase() === artistName && a.name.toLowerCase() === albumName)
        : albums.find((a) => !a.artist && a.name.toLowerCase() === albumName)

    if (!album) return null

    return album
}
