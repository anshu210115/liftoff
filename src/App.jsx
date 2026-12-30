import { MotionConfig } from 'framer-motion'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import FeaturesPage from './pages/Features'
import PricingPage from './pages/Pricing'
import Contact from './pages/Contact'
import Blogs from './pages/Blogs'
import BlogDetail from './pages/BlogDetail'
import Changelog from './pages/Changelog'
import Instructions from './pages/Instructions'
import StyleGuide from './pages/StyleGuide'
import Licenses from './pages/Licenses'
import Password from './pages/Password'
import NotFound from './pages/NotFound'
import { usePageTransition } from './hooks/usePageTransition'
import { useSmoothScroll } from './hooks/useSmoothScroll'

export default function App() {
  useSmoothScroll()
  const location = usePageTransition()

  return (
    <MotionConfig reducedMotion="user">
      <Routes location={location}>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="features" element={<FeaturesPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="contact" element={<Contact />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="blogs/:slug" element={<BlogDetail />} />
          <Route path="changelog" element={<Changelog />} />
          <Route path="instructions" element={<Instructions />} />
          <Route path="style-guide" element={<StyleGuide />} />
          <Route path="licenses" element={<Licenses />} />
          <Route path="401" element={<Password />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </MotionConfig>
  )
}
