import { Outlet } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Widgets from './components/Widgets'
import Navbar from './components/Navbar'
import ThemeModal from './components/ThemeModal'
import { useSelector } from 'react-redux'
import type { AppState } from './types/index.types'
import React from 'react'

const RootLayout = () => {
    const themeModalIsOpen = useSelector((state: AppState) => state?.ui?.themeModalIsOpen);
    const { primaryColor, backgroundColor } = useSelector((state: AppState) => state?.ui?.theme);

    React.useEffect(() => {
        const body = document.body;
        body.className = `${primaryColor} ${backgroundColor}`;
    }, [primaryColor, backgroundColor])
    
    return (
        <>
            <Navbar />
            <div className="main">
                <div className="container main__container">
                    <Sidebar />
                    <Outlet />
                    <Widgets />
                    {themeModalIsOpen && <ThemeModal />}
                </div>
            </div>
        </>
    )
}

export default RootLayout