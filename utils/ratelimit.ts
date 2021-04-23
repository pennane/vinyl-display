import { getSession } from 'next-auth/client'

const cache: Map<string, number[]> = new Map()

const ratelimit = (handler) => async (req, res) => {
    const session = await getSession({ req })
    if (!session) {
        res.status(401)
        res.end()
        return
    }
    req.session = session

    let now = Date.now()
    let requests = cache.get(session.user.email)

    if (!requests) {
        cache.set(session.user.email, [now])
        return handler(req, res)
    }

    let rateLimiting = requests[0] + 10_000 > now
    let recentRequests = requests.filter((request) => now - 1800000 < request).length
    console.log(rateLimiting, recentRequests)
    if (rateLimiting || recentRequests >= 3) {
        res.status(429)
        res.end()
        return
    }

    cache.set(session.user.email, [now, ...requests])

    if (cache.get(session.user.email).length > 3) {
        cache.set(session.user.email, cache.get(session.user.email).slice(0, 3))
    }

    return handler(req, res)
}

export default ratelimit
