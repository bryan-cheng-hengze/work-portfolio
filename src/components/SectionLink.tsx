import { Link, useLocation, type LinkProps } from 'react-router-dom'

/** A jump within this page keeps the visitor's current filters. */
export function SectionLink({ to, ...props }: Omit<LinkProps, 'to'> & { to: `#${string}` }) {
  const { search } = useLocation()
  return <Link {...props} to={{ search, hash: to }} />
}
