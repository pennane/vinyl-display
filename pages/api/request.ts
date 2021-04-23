import axios from 'axios'
import ratelimit from '../../utils/ratelimit'

const handler = async (req, res) => {
    const session = req.session
    const data = req.body
    if (!data.name || !data.artist || !session.user.name) {
        res.status(400)
        res.end()
        return
    }
    try {
        await axios.post(
            'http://46.101.114.132:3010/api/request',
            {
                request: {
                    type: 'song',
                    name: data.name,
                    artist: data.artist,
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
        console.log(error.status.code)
        console.log(error.status)
        res.status(503)
        res.end()
        return
    }

    res.status(200)
    res.end()
}

export default ratelimit(handler)
