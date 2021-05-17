import axios from 'axios'
import ratelimit from '../../utils/ratelimit'

const handler = async (req, res) => {
    const session = req.session
    const data = req.body
    if (!data.name || !data.albumArtist || !session.user.name) {
        console.log(data, session)
        res.status(400)
        res.end()
        return
    }
    try {
        await axios.post(
            `${process.env.GATEWAY_URL}/api/request`,
            {
                request: {
                    type: 'song',
                    name: data.name,
                    artist: data.artist,
                    albumArtist: data.albumArtist,
                    album: data.album,
                    nickname: data.nickname ? session.user.name : undefined,
                    message: data.message?.length > 1 && data.message?.length < 200 ? data.message : undefined
                }
            },
            {
                headers: { Authorization: process.env.VERCEL_TOKEN }
            }
        )
    } catch (error) {
        if (error.response) {
            console.log(error.response.data)
            console.log(error.response.status)
            console.log(error.response.headers)
        } else {
            console.log(error)
        }
        res.status(503)
        res.end()
        return
    }

    res.status(200)
    res.end()
}

export default ratelimit(handler)
