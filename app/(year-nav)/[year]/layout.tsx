import Link from "next/link"

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ year: string }>
}) {
  const { year } = (await params);

  return (
    <>
      <Link href="/2020">2020</Link>
      <Link href="/2021">2021</Link>
      <input />
      {year}
      {children}
    </>
  )
}
