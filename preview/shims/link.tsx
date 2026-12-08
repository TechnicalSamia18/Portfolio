import { forwardRef } from 'react'

// Stand-in for next/link: internal addresses become hash routes, external ones stay as they are.
const Link = forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }>(({ href, children, ...rest }, ref) => {
  const keep = /^(https?:|mailto:|tel:|#)/.test(href)
  return <a ref={ref} href={keep ? href : '#' + href} {...rest}>{children}</a>
})
Link.displayName = 'Link'
export default Link
