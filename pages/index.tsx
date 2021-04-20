import { GetStaticProps } from 'next'
import Vinyl from '../components/vinyl'
import { Album, getVinylData } from '../lib/vinyls'

export default function Home({ albums }: { albums: Album[] }) {
    return (
        <div className="app">
            <div className="top">
                <nav>nav</nav>
            </div>
            <div className="content">
                {/* <aside>aside</aside> */}
                <main>
                    <div className="albums">
                        {albums &&
                            albums.map((album) => (
                                <Vinyl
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
    const albums = await getVinylData()

    return {
        props: {
            albums
        }
    }
}
