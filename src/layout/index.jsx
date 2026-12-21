import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function Layout() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[800px] p-5">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
