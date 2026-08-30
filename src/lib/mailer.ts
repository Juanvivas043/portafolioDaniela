import nodemailer from 'nodemailer'
import type { Transporter } from 'nodemailer'

import { site } from '@/content/site'
import { subjectLabel, type ContactInput } from '@/lib/validation'

/**
 * MODULO EXCLUSIVO DE SERVIDOR.
 *
 * Lee credenciales SMTP de `process.env`. No lo importes NUNCA desde un
 * componente marcado con 'use client' ni desde nada que acabe en el bundle del
 * navegador: arrastraria nodemailer al cliente y expondria la configuracion.
 * Su unico consumidor legitimo es `src/app/api/contacto/route.ts`.
 */

export type SendResult = { ok: true } | { ok: false; reason: string }

/** Paleta de marca en hex: los clientes de correo no entienden variables CSS. */
const COLOR = {
  void: '#2a0210',
  carbon: '#3c0316',
  plum: '#50051e',
  mauve: '#9a2f4a',
  rose: '#e49ba6',
  blush: '#ffd3d5',
  cream: '#f7f2ea',
  paper: '#ffffff',
} as const

const FONT_STACK = "'Cormorant Garamond', Georgia, 'Times New Roman', serif"

type SmtpConfig = {
  host: string
  port: number
  secure: boolean
  user: string
  password: string
  to: string
}

/**
 * Escapa lo que escribe el visitante antes de interpolarlo en el HTML.
 *
 * Sin esto, un nombre como `<img src=x onerror=...>` se ejecutaria en el gestor
 * de correo de Daniela: es una inyeccion real, no una precaucion teorica.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Convierte saltos de linea en `<br>` sobre texto YA escapado. */
function nl2br(escaped: string): string {
  return escaped.replace(/\r?\n/g, '<br />')
}

/**
 * Lee y valida la configuracion SMTP.
 *
 * Devuelve el motivo en texto en lugar de lanzar: un `.env` incompleto es un
 * fallo de despliegue esperable, no una excepcion.
 */
function readConfig():
  | { ok: true; config: SmtpConfig }
  | { ok: false; reason: string } {
  const host = process.env.SMTP_HOST?.trim()
  const port = process.env.SMTP_PORT?.trim()
  const user = process.env.SMTP_USER?.trim()
  const password = process.env.SMTP_PASSWORD
  const to = process.env.CONTACT_TO?.trim() || user

  const missing: string[] = []
  if (!host) missing.push('SMTP_HOST')
  if (!port) missing.push('SMTP_PORT')
  if (!user) missing.push('SMTP_USER')
  if (!password) missing.push('SMTP_PASSWORD')

  if (!host || !port || !user || !password || !to) {
    return {
      ok: false,
      reason: `Falta configuracion SMTP: ${missing.join(', ') || 'CONTACT_TO'}`,
    }
  }

  const portNumber = Number.parseInt(port, 10)
  if (!Number.isFinite(portNumber) || portNumber <= 0) {
    return { ok: false, reason: 'SMTP_PORT no es un numero de puerto valido' }
  }

  return {
    ok: true,
    config: {
      host,
      port: portNumber,
      // Cualquier valor distinto de 'true' se trata como STARTTLS.
      secure: process.env.SMTP_SECURE?.trim().toLowerCase() === 'true',
      user,
      password,
      to,
    },
  }
}

/**
 * Transporte cacheado a nivel de modulo.
 *
 * Crear uno por peticion abriria una conexion SMTP nueva cada vez; reusarlo
 * mantiene viva la conexion y evita el handshake TLS en cada envio.
 */
let cachedTransport: Transporter | null = null

function getTransport(config: SmtpConfig): Transporter {
  if (cachedTransport) return cachedTransport

  cachedTransport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.password },
  })

  return cachedTransport
}

/** Envoltorio comun de los dos correos: marco oscuro, contenido en crema. */
function layout(title: string, inner: string): string {
  return `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:32px 16px;background-color:${COLOR.void};font-family:${FONT_STACK};">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;border-collapse:collapse;">
      <tr>
        <td style="padding:0 0 20px 0;border-bottom:1px solid ${COLOR.mauve};">
          <p style="margin:0;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:${COLOR.rose};">
            ${escapeHtml(site.name)}
          </p>
          <p style="margin:10px 0 0 0;font-size:30px;line-height:1.1;color:${COLOR.paper};">
            ${title}
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 0 0 0;">
          ${inner}
        </td>
      </tr>
      <tr>
        <td style="padding:32px 0 0 0;border-top:1px solid ${COLOR.plum};">
          <p style="margin:20px 0 0 0;font-size:13px;line-height:1.6;color:${COLOR.mauve};">
            ${escapeHtml(site.role)} &middot; ${escapeHtml(site.location)}<br />
            <a href="mailto:${escapeHtml(site.email)}" style="color:${COLOR.rose};text-decoration:none;">${escapeHtml(site.email)}</a>
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

/** Fila etiqueta/valor del aviso interno. */
function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:0 0 18px 0;">
      <p style="margin:0 0 6px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${COLOR.rose};">${escapeHtml(label)}</p>
      <p style="margin:0;font-size:17px;line-height:1.6;color:${COLOR.cream};">${value}</p>
    </td>
  </tr>`
}

function buildNotice(input: ContactInput, asunto: string) {
  const nombre = escapeHtml(input.nombre)
  const email = escapeHtml(input.email)
  const mensaje = nl2br(escapeHtml(input.mensaje))

  const html = layout(
    'Nuevo mensaje del portafolio',
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
      ${row('Nombre', nombre)}
      ${row(
        'Correo',
        `<a href="mailto:${email}" style="color:${COLOR.blush};text-decoration:none;">${email}</a>`,
      )}
      ${row('Motivo', escapeHtml(asunto))}
      <tr>
        <td style="padding:6px 0 0 0;">
          <p style="margin:0 0 10px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${COLOR.rose};">Mensaje</p>
          <div style="padding:20px;background-color:${COLOR.carbon};border-left:2px solid ${COLOR.mauve};">
            <p style="margin:0;font-size:17px;line-height:1.7;color:${COLOR.cream};">${mensaje}</p>
          </div>
        </td>
      </tr>
    </table>`,
  )

  const text = [
    'Nuevo mensaje del portafolio',
    '',
    `Nombre: ${input.nombre}`,
    `Correo: ${input.email}`,
    `Motivo: ${asunto}`,
    '',
    'Mensaje:',
    input.mensaje,
  ].join('\n')

  return { html, text }
}

function buildReceipt(input: ContactInput, asunto: string) {
  const nombre = escapeHtml(input.nombre)
  const mensaje = nl2br(escapeHtml(input.mensaje))

  const html = layout(
    `Gracias, ${nombre}`,
    `<p style="margin:0 0 18px 0;font-size:18px;line-height:1.7;color:${COLOR.cream};">
      Recibí tu mensaje sobre <strong style="color:${COLOR.blush};font-weight:600;">${escapeHtml(asunto)}</strong>.
      Lo leo con calma y te respondo en menos de 48 horas hábiles.
    </p>
    <p style="margin:0 0 26px 0;font-size:18px;line-height:1.7;color:${COLOR.cream};">
      Mientras tanto, esta es la copia de lo que me escribiste.
    </p>
    <div style="padding:20px;background-color:${COLOR.carbon};border-left:2px solid ${COLOR.mauve};">
      <p style="margin:0;font-size:16px;line-height:1.7;color:${COLOR.blush};">${mensaje}</p>
    </div>
    <p style="margin:26px 0 0 0;font-size:18px;line-height:1.7;color:${COLOR.cream};">
      Un abrazo,<br />
      <span style="color:${COLOR.rose};">${escapeHtml(site.firstName)}</span>
    </p>`,
  )

  const text = [
    `Gracias, ${input.nombre}.`,
    '',
    `Recibí tu mensaje sobre ${asunto}. Lo leo con calma y te respondo en menos de 48 horas hábiles.`,
    '',
    'Copia de tu mensaje:',
    input.mensaje,
    '',
    `Un abrazo, ${site.firstName}`,
  ].join('\n')

  return { html, text }
}

/**
 * Envia el aviso a Daniela y el acuse de recibo al visitante.
 *
 * Nunca lanza: cualquier fallo de SMTP vuelve como `{ ok: false, reason }` para
 * que la ruta decida el codigo de respuesta.
 */
export async function sendContactEmail(
  input: ContactInput,
): Promise<SendResult> {
  const configResult = readConfig()
  if (!configResult.ok) {
    return { ok: false, reason: configResult.reason }
  }

  const { config } = configResult
  const asunto = subjectLabel(input.asunto)
  const from = `"${site.name} | Portafolio" <${config.user}>`

  try {
    const transport = getTransport(config)
    const notice = buildNotice(input, asunto)
    const receipt = buildReceipt(input, asunto)

    // El aviso va primero: si solo uno de los dos correos logra salir, que sea
    // el que hace llegar el mensaje a Daniela.
    await transport.sendMail({
      from,
      to: config.to,
      subject: `Portafolio · ${asunto} · ${input.nombre}`,
      // Responder desde la bandeja de Daniela escribe ya al visitante.
      replyTo: `"${input.nombre}" <${input.email}>`,
      html: notice.html,
      text: notice.text,
    })

    await transport.sendMail({
      from,
      to: input.email,
      subject: `Recibí tu mensaje · ${site.name}`,
      replyTo: config.to,
      html: receipt.html,
      text: receipt.text,
    })

    return { ok: true }
  } catch (error) {
    // Solo el mensaje: el objeto de error de nodemailer puede arrastrar la
    // contrasena en `error.command` o en la traza de autenticacion.
    const reason =
      error instanceof Error ? error.message : 'Error desconocido de SMTP'
    return { ok: false, reason }
  }
}
