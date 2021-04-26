import * as fs from 'fs'
const files = fs.readdirSync('./vinyl')

type Album = {
    name: string
    artist: string | null
    tracks: string[]
    year: number | undefined
    ignore?: boolean
}

const albums: Map<string, Album> = new Map()

files.forEach((fullFileName) => {
    if (!fullFileName.endsWith('.jpg')) return

    const file = fullFileName.slice(0, -4).split('_')
    let album: Album

    if (file.length === 2) {
        let [albumName] = file
        album = { name: albumName, artist: null, tracks: [], year: undefined }
    } else {
        let [artist, albumName] = file
        album = { name: albumName, artist: artist, tracks: [], year: undefined }
    }

    if (albums.has(album.artist ? album.artist + ' - ' + album.name : album.name)) {
        album.artist
            ? fs.copyFileSync(
                  './vinyl/' + fullFileName,
                  './all/' + album.artist + ' - ' + album.name + '/' + fullFileName
              )
            : fs.copyFileSync('./vinyl/' + fullFileName, './all/' + album.name + '/' + fullFileName)

        return
    }

    albums.set(album.artist ? album.artist + ' - ' + album.name : album.name, album)

    if (!album.artist) {
        let folderName = './all/' + album.name
        fs.existsSync(folderName) ? null : fs.mkdirSync(folderName)
        fs.writeFileSync(folderName + '/album.json', JSON.stringify(album))
        fs.copyFileSync('./vinyl/' + fullFileName, folderName + '/' + fullFileName)
        return
    } else {
        let folderName = './all/' + album.artist + ' - ' + album.name
        fs.existsSync(folderName) ? null : fs.mkdirSync(folderName)
        fs.writeFileSync(folderName + '/album.json', JSON.stringify(album))
        fs.copyFileSync('./vinyl/' + fullFileName, folderName + '/' + fullFileName)
        return
    }
})
