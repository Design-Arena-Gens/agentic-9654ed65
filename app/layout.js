export const metadata = {
  title: 'Web Developer Portfolio',
  description: 'Professional web developer portfolio showcasing projects and skills',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
