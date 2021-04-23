import axios from 'axios'
import ratelimit from '../../utils/ratelimit'

const handler = async (req, res) => {
    const session = req.session
    const data = req.body
    if (!data.name || !data.artist || !session.user.name) return
    await axios.post(
        'http://46.101.114.132:3010/api/request',
        {
            request: {
                type: 'song',
                name: data.name,
                artist: data.artist,
                album: data.album,
                nickname: session.user.name
            }
        },
        {
            headers: { Authorization: process.env.VERCEL_TOKEN }
        }
    )
    res.status(200)
    res.end()
}

export default ratelimit(handler)
