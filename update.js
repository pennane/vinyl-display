const fs = require('fs/promises')

async function getVinyls() {
    const albums = await JSON.parse(await fs.readFile('./data/albums.json', 'utf8'))
    const updates = await JSON.parse(await fs.readFile('./out.json', 'utf8'))
    const combined = albums.map((album) => {
        if (album.artist) {
            const updated = updates.find((a) => {
                return (
                    a.artist?.toLowerCase() === album.artist.toLowerCase() &&
                    a.name.toLowerCase() === album.name.toLowerCase()
                )
            })
            return updated || album
        } else {
            const updated = updates.find((a) => a.name.toLowerCase() === album.name.toLowerCase())
            return updated || album
        }
    })

    updates.forEach((album) => {
        let hasUpdated = combined.find((a) => a.name.toLowerCase() === album.name.toLowerCase())
        if (!hasUpdated) console.log(album.name, 'failed')
    })

    fs.writeFile('./combined.json', JSON.stringify(combined), 'utf-8')
    return albums
}

getVinyls()
