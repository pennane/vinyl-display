import React, { ReactNode } from 'react'
import Topbar from './topbar'
const Layout = ({ children, className }: { children: ReactNode; className?: string }) => {
    return (
        <div className={'app ' + className}>
            <Topbar />
            {children}
        </div>
    )
}

export default Layout
