const path = require('path')
require('dotenv').config(path.resolve(process.cwd(), '.env.local'))
const axios = require('axios')
const fs = require('fs/promises')
const stringSimilarity = require('string-similarity')
const apiKey = process.env.LASTFM_ID

async function getVinyls() {
    const albums = await JSON.parse(await fs.readFile('./data/albums.json', 'utf8'))
    return albums
}

const fetchTracks = async ({ artist, album }) => {
    let url = `http://ws.audioscrobbler.com/2.0/?method=album.getinfo&api_key=${apiKey}&artist=${artist}&album=${album}&format=json`
    let response = await axios.get(encodeURI(url))
    if (!response?.data?.album?.tracks) {
        return null
    }
    return response.data.album.tracks.track.map((track) => {
        return { name: track.name, duration: track.duration, artist: track.artist.name }
    })
}

const searchAndfetchTracks = async ({ artist, album }) => {
    let searchUrl = `http://ws.audioscrobbler.com/2.0/?method=album.search&album=${album}&api_key=${apiKey}&format=json&limit=10`
    let searchResponse = await axios.get(encodeURI(searchUrl))
    let albummatches = searchResponse.data.results.albummatches.album
    if (albummatches.length === 0) return null
    let artists = albummatches.map((album) => {
        return album.artist.toLowerCase()
    })
    if (!artist || !artists || artists.length === 0)
        return await fetchTracks({ album: albummatches[0].name, artist: albummatches[0].artist })
    let closest = stringSimilarity.findBestMatch(artist, artists).bestMatch.target

    let closestAlbum = albummatches.find((album) => album.artist.toLowerCase() === closest)

    if (!closestAlbum) return

    return await fetchTracks({ album: closestAlbum.name, artist: closestAlbum.artist })
}

const mergeTracks = async () => {
    let vinyls = await getVinyls()
    let updatedAlbums = []
    for await (vinyl of vinyls) {
        if (vinyl.tracks.length !== 0 || vinyl.ignore) continue
        let tracks = await fetchTracks({ artist: vinyl.artist, album: vinyl.name })
        if (!tracks || tracks.length === 0) {
            tracks = await searchAndfetchTracks({ artist: vinyl.artist, album: vinyl.name })
        }
        if (!tracks || tracks.length === 0) {
            console.log('Failed for', vinyl.artist, vinyl.name)
            updatedAlbums.push(vinyl)
            continue
        }
        updatedAlbums.push({ ...vinyl, tracks })
        console.log('Succesfully got tracks for', vinyl.artist, vinyl.name)
    }
    fs.writeFile('./out.json', JSON.stringify(updatedAlbums))
    return
}

mergeTracks()
