import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import Layout from '@/components/Layout'
import { Button, Headline } from '@/components/ui'
import Home from '@/pages/Home'
const About = lazy(() => import('@/pages/About'))
const Businesses = lazy(() => import('@/pages/Businesses').then((m) => ({ default: m.Businesses })))
const BusinessDetail = lazy(() => import('@/pages/Businesses').then((m) => ({ default: m.BusinessDetail })))
const BrandsPartners = lazy(() => import('@/pages/BrandsPartners'))
const Projects = lazy(() => import('@/pages/Projects').then((m) => ({ default: m.Projects })))
const ProjectDetail = lazy(() => import('@/pages/Projects').then((m) => ({ default: m.ProjectDetail })))
const Partnerships = lazy(() => import('@/pages/Partnerships'))
const News = lazy(() => import('@/pages/News').then((m) => ({ default: m.News })))
const Article = lazy(() => import('@/pages/News').then((m) => ({ default: m.Article })))
const Careers = lazy(() => import('@/pages/Careers'))
const Contact = lazy(() => import('@/pages/Contact'))
const Resources = lazy(() => import('@/pages/Resources'))

function NotFound() {
  return (
    <section className="dark flex min-h-[80svh] items-end bg-night pt-32 pb-20 text-arctic">
      <div className="frame">
        <Headline lines={['This page has', 'moved on.']} className="text-[clamp(2.7rem,6.6vw,5.75rem)] leading-[1.06]" />
        <p className="mt-6 max-w-lg text-lg text-mist">It may have moved, or the address may be mistyped.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to="/">Back to the home page</Button>
          <Button to="/businesses" variant="outline" icon={null}>See our businesses</Button>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="businesses" element={<Businesses />} />
          <Route path="businesses/:slug" element={<BusinessDetail />} />
          <Route path="brands-partners" element={<BrandsPartners />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="partnerships" element={<Partnerships />} />
          <Route path="news" element={<News />} />
          <Route path="news/:slug" element={<Article />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
          <Route path="resources" element={<Resources />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </MotionConfig>
  )
}
