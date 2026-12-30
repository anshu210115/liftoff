import { Fragment } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  const { pathname } = useLocation()

  return (
    <div className="overflow-clip">
      <Navbar />
      {/* Keyed, so going from one blog post to another also counts as a new page. */}
      <Fragment key={pathname}>
        <Outlet />
      </Fragment>
      <Footer />
    </div>
  )
}
