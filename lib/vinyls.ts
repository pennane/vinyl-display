import fs from 'fs/promises'
import fsSync from 'fs'

export type Track = {
    name: string
    artist?: string
    duration?: string
}

export type Album = {
    name: string
    artist: string | null
    tracks: Track[]
    year: number | undefined
}

export async function getVinyls() {
    const allPaths = await fs.readdir('./vinyl')
    const albumFolders = await allPaths.filter(async (name) => {
        let stats = await fs.lstat('./vinyl/' + name)
        if (!stats) throw new Error('no stats for ' + name)
        return stats.isDirectory() && name !== '.DS_Store'
    })

    let albums: Album[] = []

    await Promise.all(
        albumFolders.map(async (folder) => {
            if (folder === '.DS_Store') return
            const rawData = await fs.readFile(`./vinyl/${folder}/album.json`, 'utf8')
            if (!rawData) throw new Error('no data for ' + folder)
            const album: Album = JSON.parse(rawData)
            albums = albums.concat(album)
        })
    )

    albums = albums.sort((a, b) => {
        if (a.artist) {
            return a.artist.concat(a.name).localeCompare(b.artist ? b.artist.concat(b.name) : b.name)
        }

        return a.name.localeCompare(b.artist ? b.artist.concat(b.name) : b.name)
    })

    return albums
}

export function getAllVinylIds() {
    const allPaths = fsSync.readdirSync('./vinyl')
    const albumFolders = allPaths.filter((name) => {
        let stats = fsSync.lstatSync('./vinyl/' + name)
        if (!stats) throw new Error('no stats for ' + name)
        return stats.isDirectory() && name !== '.DS_Store'
    })
    return albumFolders.map((fileName) => {
        return {
            params: {
                id: fileName.toString()
            }
        }
    })
}

export async function getVinylById(id: string): Promise<Album | null> {
    const rawData = await fs.readFile(`./vinyl/${id}/album.json`, 'utf8')
    if (!rawData) return null
    const album: Album = JSON.parse(rawData)
    return album
}
