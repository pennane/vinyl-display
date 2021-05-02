import fs from 'fs/promises'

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

export async function getVinyls(): Promise<Album[]> {
    const raw = await fs.readFile('./data/albums.json', { encoding: 'utf8' })
    let albums: Album[] = JSON.parse(raw)
    return albums
}

export async function getAllVinylIds() {
    let albums = await getVinyls()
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
    artistName?: string
    albumName: string
}): Promise<Album | null> {
    const albums = await getVinyls()
    if (artistName) {
        return albums.find(
            (a) => a.artist && a.artist.toLowerCase() === artistName && a.name.toLowerCase() === albumName
        )
    }
    return albums.find((a) => !a.artist && a.name.toLowerCase() === albumName)
}
