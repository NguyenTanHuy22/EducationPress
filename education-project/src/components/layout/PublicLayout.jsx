import { Outlet } from 'react-router'
import { MainFooter } from './MainFooter'
import { MainHeader } from './MainHeader'
import { PageBreadcrumb } from './PageBreadcrumb.jsx'

export function PublicLayout() {
  return (
    <div className="min-h-screen">
      <MainHeader />
      <PageBreadcrumb />
      <Outlet />
      <MainFooter />
    </div>
  )
}
