import { getSession } from 'next-auth/client'
import axios from 'axios'

export default async (req, res) => {
    const session = await getSession({ req })
    if (session) {
        const data = req.body
        if (!data.name || !data.artist) return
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
    } else {
        res.status(401)
    }
    res.end()
}
