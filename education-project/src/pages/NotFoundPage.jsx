import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="rounded-lg border border-amber-200 bg-amber-50 p-8 text-center shadow-sm">
      <p className="text-sm font-medium uppercase tracking-wide text-amber-800">
        404
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-slate-900">
        Không tìm thấy trang
      </h1>
      <p className="mt-2 text-slate-600">
        Đường dẫn này chưa được khai báo hoặc không tồn tại.
      </p>
      <Link
        className="mt-6 inline-block rounded-md bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        to="/"
      >
        Về trang chủ
      </Link>
    </section>
  )
}
