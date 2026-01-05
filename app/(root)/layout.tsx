import React, {ReactNode} from 'react'
import Navbar from "@/components/layout/navbar";

const Layout = ({children}: { children: ReactNode }) => {
    return (
        <>
            <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Navbar/>
            </header>

            <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
                {children}
            </main>
        </>
    )
}
export default Layout
