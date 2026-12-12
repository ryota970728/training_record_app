import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col text-center text-[#2c3e50] antialiased">
      <div className="fixed top-0 z-10 w-full bg-[#df5656] text-white">
        <Header />
      </div>

      {/* 上部：5vh固定。下部：9vh固定 */}
      <main className="flex-1 pt-[5vh] pb-[9vh]">
        <Outlet />
      </main>

      {/* 下部：7vh固定 */}
      <div className="fixed bottom-3 left-3 right-3 z-10 h-[7vh] overflow-hidden rounded-3xl shadow-[0_4px_16px_rgba(139,30,30,0.18)]">
        <Footer />
      </div>
    </div>
  )
}

export default Layout
