export default function BlogLayout({
  children,
}: Readonly<{   children: React.ReactNode }>) {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 pb-32">
      {children}
    </div>
  )
}