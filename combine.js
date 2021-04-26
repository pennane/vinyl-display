const fs = require('fs/promises')

async function getVinyls() {
    const allPaths = await fs.readdir('./vinyl')
    console.log(allPaths.length)
    const albumFolders = await allPaths.filter(async (name) => {
        let stats = await fs.lstat('./vinyl/' + name)
        if (!stats) throw new Error('no stats for ' + name)
        return stats.isDirectory() && name !== '.DS_Store'
    })

    await Promise.all(albumFolders)

    console.log(albumFolders.length)

    let albums = []

    for await (albumname of albumFolders) {
        if (albumname === '.DS_Store') return
        const rawData = await fs.readFile(`./vinyl/${albumname}/album.json`, 'utf8')
        if (!rawData || rawData.length < 10) throw new Error('no data for ' + folder)
        const album = JSON.parse(rawData)
        albums = albums.concat(album)
    }

    // let albums = albumFolders.map(async (folder) => {
    //     if (folder === '.DS_Store') return
    //     const rawData = await fs.readFile(`./vinyl/${folder}/album.json`, 'utf8')
    //     if (!rawData) throw new Error('no data for ' + folder)
    //     const album = JSON.parse(rawData)
    //     albums = albums.concat(album)
    // })

    console.log(albums.length)

    // albums = albums.sort((a, b) => (a.artist || a.name).localeCompare(b.artist || b.name))

    fs.writeFile('./combined.json', JSON.stringify(albums), 'utf-8')
    return albums
}

getVinyls()
