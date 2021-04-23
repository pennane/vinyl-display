import React from 'react'
import Topbar from './topbar'
const Layout = ({ children }) => {
    return (
        <div className="app">
            <Topbar />
            {children}
        </div>
    )
}

export default Layout
