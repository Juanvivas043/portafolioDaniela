import { sendContactEmail } from '@/lib/mailer'
import { contactSchema, toFieldErrors } from '@/lib/validation'

/** nodemailer abre sockets TCP: el runtime edge no puede ejecutarlo. */
export const runtime = 'nodejs'

/** Nunca cachear una ruta que envia correo. */
export const dynamic = 'force-dynamic'

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 3

type RateEntry = { count: number; expiresAt: number }

/**
 * Limitador de frecuencia en memoria del proceso.
 *
 * OJO EN PRODUCCION: al vivir en el proceso, cada instancia lleva su propio
 * contador y un despliegue serverless o con varias replicas multiplica el
 * limite real por el numero de instancias. Para un limite de verdad hay que
 * mover esto a un almacen compartido (Redis, Upstash, KV).
 */
const rateLimitStore = new Map<string, RateEntry>()

/** Purga las entradas caducadas para que el Map no crezca sin techo. */
function pruneExpired(now: number): void {
  for (const [key, entry] of rateLimitStore) {
    if (entry.expiresAt <= now) rateLimitStore.delete(key)
  }
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfter: number } {
  const now = Date.now()
  pruneExpired(now)

  const entry = rateLimitStore.get(ip)

  if (!entry || entry.expiresAt <= now) {
    rateLimitStore.set(ip, { count: 1, expiresAt: now + WINDOW_MS })
    return { allowed: true, retryAfter: 0 }
  }

  if (entry.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfter: Math.ceil((entry.expiresAt - now) / 1000),
    }
  }

  entry.count += 1
  return { allowed: true, retryAfter: 0 }
}

/**
 * Identifica al cliente por IP.
 *
 * Detras de un proxy la IP real viaja en `x-forwarded-for`, cuyo primer valor
 * es el cliente original; el resto son los saltos intermedios.
 */
function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const first = forwarded?.split(',')[0]?.trim()
  if (first) return first

  return request.headers.get('x-real-ip')?.trim() || 'desconocida'
}

function json(body: unknown, status: number, headers?: HeadersInit): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', ...headers },
  })
}

export async function POST(request: Request): Promise<Response> {
  // Un cuerpo malformado es entrada invalida del cliente, no un fallo nuestro:
  // se responde 400, no 500.
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return json(
      { ok: false, message: 'No pudimos leer el formulario. Inténtalo de nuevo.' },
      400,
    )
  }

  // El honeypot se mira ANTES de validar: si un bot lo rellena hay que fingir
  // exito, no devolver un 400 que le indique como corregir el envio.
  const honeypot =
    typeof payload === 'object' && payload !== null && 'sitio' in payload
      ? (payload as { sitio?: unknown }).sitio
      : undefined

  if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
    return json({ ok: true }, 200)
  }

  const parsed = contactSchema.safeParse(payload)
  if (!parsed.success) {
    return json({ ok: false, errors: toFieldErrors(parsed.error) }, 400)
  }

  const { allowed, retryAfter } = checkRateLimit(clientIp(request))
  if (!allowed) {
    const minutes = Math.max(1, Math.ceil(retryAfter / 60))
    return json(
      {
        ok: false,
        message: `Has enviado varios mensajes seguidos. Vuelve a intentarlo en ${minutes} minuto${minutes === 1 ? '' : 's'}.`,
      },
      429,
      { 'retry-after': String(retryAfter) },
    )
  }

  const result = await sendContactEmail(parsed.data)

  if (!result.ok) {
    // El motivo real puede nombrar variables de entorno o el host SMTP: se
    // queda en el log del servidor y al visitante le llega un texto neutro.
    console.error('[contacto] fallo al enviar:', result.reason)
    return json(
      {
        ok: false,
        message:
          'No pudimos enviar tu mensaje ahora mismo. Escríbeme directamente por correo y lo resolvemos.',
      },
      502,
    )
  }

  return json({ ok: true }, 200)
}
