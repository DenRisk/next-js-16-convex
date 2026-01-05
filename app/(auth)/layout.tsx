import React, {ReactNode} from 'react'

const Layout = ({children}: { children: ReactNode }) => {
    return (
        <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-full max-w-md mx-auto">
                    {children}
                </div>
            </div>
        </main>
    )
}
export default Layout
