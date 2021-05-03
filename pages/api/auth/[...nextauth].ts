import NextAuth from 'next-auth'
import Providers from 'next-auth/providers'

export default NextAuth({
    providers: [
        Providers.Discord({
            clientId: process.env.DISCORD_ID,
            clientSecret: process.env.DISCORD_SECRET,
            scope: 'identify guilds email'
        })
    ],
    callbacks: {},
    jwt: {
        signingKey: process.env.JWT_SIGNING_PRIVATE_KEY
    }
})
