import Link from 'next/link'
import { useRouter } from 'next/router'
import React from 'react'
import SignIn from './signin'

const Topbar = () => {
    const router = useRouter()
    return (
        <div className="topbar">
            <nav>
                {router.pathname !== '/' && (
                    <Link href="/">
                        <button className="back-link">Takaisin</button>
                    </Link>
                )}
            </nav>
            <SignIn />
        </div>
    )
}

export default Topbar
