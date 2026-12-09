/**
 * Variables de entorno del servidor.
 * Nunca importar este archivo desde componentes de cliente.
 */
export const env = {
  AUTH_URL: process.env.AUTH_URL!,
  APP_SECRET: process.env.APP_SECRET!
}
