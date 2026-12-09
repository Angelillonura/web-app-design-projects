/**
 * Identidad de la aplicación.
 *
 * Todos los textos de marca se leen desde variables de entorno para que el
 * código no quede atado a un producto o empresa en particular.
 */
export const brand = {
  appName: process.env.NEXT_PUBLIC_APP_NAME || 'Portal de clientes',
  appDescription:
    process.env.NEXT_PUBLIC_APP_DESCRIPTION ||
    'Plataforma para la gestión de envíos, órdenes de pago y datos fiscales de clientes.',
  companyName: process.env.NEXT_PUBLIC_COMPANY_NAME || '',
  companyUrl: process.env.NEXT_PUBLIC_COMPANY_URL || '',
  logo: '/images/brand/logo.svg'
}
