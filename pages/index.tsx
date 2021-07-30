import { GetStaticProps } from 'next'
import { useState } from 'react'
import Layout from '../components/layout'
import Vinyl from '../components/vinyl'
import { Album, getVinyls } from '../lib/vinyls'

export default function Home({ albums }: { albums: Album[] }) {
    const [openIndex, setOpenIndex] = useState(null)
    albums = albums.sort((a, b) => {
        if (a.artist) {
            return a.artist.concat(a.name).localeCompare(b.artist ? b.artist.concat(b.name) : b.name)
        }
        return a.name.localeCompare(b.artist ? b.artist.concat(b.name) : b.name)
    })
    return (
        <Layout>
            <div className="content">
                <main>
                    <div className="albums">
                        {albums &&
                            albums
                                // .filter((album) => (album as any).reduced)
                                .map((album, i) => (
                                    <Vinyl
                                        index={i}
                                        openIndex={openIndex}
                                        setOpenIndex={setOpenIndex}
                                        key={album.artist ? album.artist + ' - ' + album.name : album.name}
                                        album={album}
                                    />
                                ))}
                    </div>
                </main>
            </div>
        </Layout>
    )
}

export const getStaticProps: GetStaticProps = async () => {
    const albums = await getVinyls()

    return {
        props: {
            albums
        }
    }
}
