import { Link } from 'react-router-dom'

// Enlace que usa el router si va a otra página de la web (empieza por /) y un <a> normal si es un ancla o una dirección externa
export default function EnlaceInterno({ href, children, ...props }) {
  if (href?.startsWith('/')) return <Link to={href} {...props}>{children}</Link>
  return <a href={href} {...props}>{children}</a>
}
