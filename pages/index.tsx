import { GetStaticProps } from 'next'
import { useState } from 'react'
import Vinyl from '../components/vinyl'
import { Album, getVinyls } from '../lib/vinyls'

export default function Home({ albums }: { albums: Album[] }) {
    const [openIndex, setOpenIndex] = useState(null)
    return (
        <div className="app">
            {/* <div className="top">
                <nav>nav</nav>
            </div> */}
            <div className="content">
                <main>
                    <div className="albums">
                        {albums &&
                            albums.map((album, i) => (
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
        </div>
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
