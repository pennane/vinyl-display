import fs from 'fs/promises'

export type Album = {
    name: string
    artist: string | null
    tracks: string[]
    year: number | undefined
}

export async function getVinylData() {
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
    return albums
}
