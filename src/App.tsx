import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { BackToTop } from './components/BackToTop'
import { Layout } from './components/chrome'
import { ScrollManager } from './components/routing'
import { ROUTES } from './content/site'
import { AboutPage } from './pages/about/AboutPage'
import { CookingVideosPage } from './pages/cooking-videos/CookingVideosPage'
import { HalalPolicyPage } from './pages/halal/HalalPolicyPage'
import { HomePage } from './pages/home/HomePage'
import { IrHomePage } from './pages/investors/home/IrHomePage'
import { IrLayout } from './pages/investors/IrLayout'
import { IrSectionIndex, IrSubPage } from './pages/investors/IrSubPage'
import { IrContactPage } from './pages/investors/sections/contact/ContactPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProductDetailPage } from './pages/products/ProductDetailPage'
import { ProductsPage } from './pages/products/ProductsPage'
import { ShopPage } from './pages/shop/ShopPage'
import { SustainabilityPage } from './pages/sustainability/SustainabilityPage'
import { WhereToBuyPage } from './pages/where-to-buy/WhereToBuyPage'

/** Route table only, so tests can render it inside a MemoryRouter. The back-to-top button is on every page. */
export function AppRoutes() {
  return (
    <>
      <ScrollManager />
      <Routes>
        {/* Home and Shop draw their own chrome: the transparent home header, and the shop's own bars. */}
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.shop} element={<ShopPage />} />
        <Route element={<Layout />}>
          <Route path={ROUTES.about} element={<AboutPage />} />
          <Route path={ROUTES.products} element={<ProductsPage />} />
          <Route path={`${ROUTES.products}/:slug`} element={<ProductDetailPage />} />
          <Route path={ROUTES.cookingVideos} element={<CookingVideosPage />} />
          <Route path={ROUTES.investors} element={<IrLayout />}>
            <Route index element={<IrHomePage />} />
            <Route path="contact" element={<IrContactPage />} />
            <Route path=":section" element={<IrSectionIndex />} />
            <Route path=":section/:page" element={<IrSubPage />} />
          </Route>
          <Route path={ROUTES.distributors} element={<WhereToBuyPage />} />
          <Route path={ROUTES.legacyWhereToBuy} element={<Navigate to={ROUTES.distributors} replace />} />
          <Route path={ROUTES.legacyOnsiteOutlets} element={<Navigate to={ROUTES.distributors} replace />} />
          <Route path={ROUTES.halalPolicy} element={<HalalPolicyPage />} />
          <Route path={ROUTES.sustainability} element={<SustainabilityPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <BackToTop />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  )
}
