const axios = require('axios')
const fs = require('fs/promises')
const stringSimilarity = require('string-similarity')
let apiKey = '134b073f9adf5d938a34ffa71f9fa78b'

async function getVinyls() {
    const allPaths = await fs.readdir('./vinyl')
    const albumFolders = await allPaths.filter(async (name) => {
        let stats = await fs.lstat('./vinyl/' + name)
        if (!stats) throw new Error('no stats for ' + name)
        return stats.isDirectory() && name !== '.DS_Store'
    })

    let albums = []

    await Promise.all(
        albumFolders.map(async (folder) => {
            if (folder === '.DS_Store') return
            const rawData = await fs.readFile(`./vinyl/${folder}/album.json`, 'utf8')
            if (!rawData) throw new Error('no data for ' + folder)
            const album = JSON.parse(rawData)
            albums = albums.concat(album)
        })
    )

    albums = albums.sort((a, b) => (a.artist || a.name).localeCompare(b.artist || b.name))

    return albums
}

const fetchTracks = async ({ artist, album }) => {
    let url = `http://ws.audioscrobbler.com/2.0/?method=album.getinfo&api_key=${apiKey}&artist=${artist}&album=${album}&format=json`
    let response = await axios.get(encodeURI(url))
    if (!response?.data?.album?.tracks) {
        return null
    }
    return response.data.album.tracks.track.map((track) => {
        console.log(track)
        return { name: track.name, duration: track.duration, artist: track.artist.name }
    })
}

const searchAndfetchTracks = async ({ artist, album }) => {
    let searchUrl = `http://ws.audioscrobbler.com/2.0/?method=album.search&album=${album}&api_key=${apiKey}&format=json&limit=10`
    let searchResponse = await axios.get(encodeURI(searchUrl))
    let albummatches = searchResponse.data.results.albummatches.album
    let artists = albummatches.map((album) => {
        return album.artist.toLowerCase()
    })
    let closest = stringSimilarity.findBestMatch(artist, artists).bestMatch.target

    let closestAlbum = albummatches.find((album) => album.artist.toLowerCase() === closest)

    if (!closestAlbum) return

    return await fetchTracks({ album: closestAlbum.name, artist: closestAlbum.artist })
}

const mergeTracks = async () => {
    let vinyls = await getVinyls()
    await Promise.all(
        vinyls.map(async (vinyl) => {
            if (!vinyl.artist || vinyl.tracks.length !== 0) return
            console.log('Searching for', vinyl.artist, vinyl.name)
            let tracks = await fetchTracks({ artist: vinyl.artist, album: vinyl.name })
            if (!tracks || tracks.length === 0) return

            let updated = { ...vinyl, tracks }

            if (!vinyl.artist) {
                await fs.writeFile(`./vinyl/${vinyl.name}/album.json`, JSON.stringify(updated), 'utf8')
                console.log('Succesfully wrote tracks for', vinyl.name)
                return
            }

            await fs.writeFile(`./vinyl/${vinyl.artist} - ${vinyl.name}/album.json`, JSON.stringify(updated), 'utf8')
            console.log('Succesfully wrote tracks for', vinyl.artist, vinyl.name)
        })
    )
    return 'yes'
}

mergeTracks().then(console.log)
