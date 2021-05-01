import Link from 'next/link'
import { withRouter, NextRouter } from 'next/router'
import React from 'react'
import SignIn from './signin'

interface WithRouterProps {
    router: NextRouter
}

const Topbar = ({ router }: WithRouterProps) => {
    return (
        <div className="topbar">
            <nav>
                <Link href="/">
                    <a className={router.pathname === '/' ? 'current nav-link' : 'nav-link'}>Kaikki</a>
                </Link>
                <Link href="/popular">
                    <a className={router.pathname === '/popular' ? 'current nav-link' : 'nav-link'}>Suosituimmat</a>
                </Link>
                <Link href="/tracks">
                    <a className={router.pathname === '/tracks' ? 'current nav-link' : 'nav-link'}>Kappaleet</a>
                </Link>
            </nav>
            <SignIn />
        </div>
    )
}

export default withRouter(Topbar)
