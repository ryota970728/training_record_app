import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col text-center text-[#2c3e50] antialiased">
      <div className="fixed top-0 left-0 z-10 w-full bg-[#df5656] text-white">
        <Header />
      </div>

      <main className="flex-1 pt-[5vh] pb-[7vh]">
        <Outlet />
      </main>

      <div className="fixed bottom-0 left-0 z-10 h-[7vh] w-full bg-[#df5656] text-white">
        <Footer />
      </div>
    </div>
  )
}

export default Layout
