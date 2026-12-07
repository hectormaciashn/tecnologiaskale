"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { solutions } from "@/lib/solutions";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  values?: Record<string, string>;
  fieldErrors?: Partial<Record<"nombre" | "empresa" | "email" | "telefono" | "solucion" | "mensaje" | "privacidad", string[]>>;
};

const solutionValues = ["ciberseguridad", "infraestructura-ti", "backup-recovery", "redes-empresariales", "otro"] as const;

const schema = z.object({
  nombre: z.string().trim().min(2, "Escriba su nombre.").max(100, "Use como máximo 100 caracteres."),
  empresa: z.string().trim().max(120, "Use como máximo 120 caracteres.").optional().default(""),
  email: z.email("Escriba un correo válido, por ejemplo nombre@empresa.com.").max(160),
  telefono: z
    .string()
    .trim()
    .max(30, "Use como máximo 30 caracteres.")
    .regex(/^[0-9+()\-\s]*$/, "Use solo números, espacios y los signos + ( ) -.")
    .optional()
    .default(""),
  solucion: z.enum(solutionValues, "Seleccione una opción."),
  mensaje: z.string().trim().min(10, "Cuéntenos un poco más (mínimo 10 caracteres).").max(4000),
  privacidad: z.literal("on", "Debe aceptar la política de privacidad para continuar."),
});

// Best-effort in-memory throttle per isolate. On Cloudflare the real limit is a WAF rate limiting rule
// on POST /contacto (see README); Turnstile below blocks automated submissions.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function throttled(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured (local development)
  if (!token) return false;
  try {
    const body = new FormData();
    body.append("secret", secret);
    body.append("response", token);
    if (ip !== "unknown") body.append("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const out = (await res.json()) as { success?: boolean };
    return out.success === true;
  } catch (err) {
    console.error("[contacto] Error al verificar Turnstile:", err);
    return false;
  }
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never fill this hidden field.
  if (String(formData.get("website") ?? "").length > 0) {
    return { status: "success", message: "Recibimos su mensaje. Le responderemos a la brevedad." };
  }

  const h = await headers();
  const ip =
    h.get("cf-connecting-ip") || h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (throttled(ip)) {
    return { status: "error", message: "Recibimos varios envíos seguidos. Intente de nuevo en unos minutos." };
  }

  const raw = Object.fromEntries(formData);
  const values = Object.fromEntries(
    ["nombre", "empresa", "email", "telefono", "solucion", "mensaje", "privacidad"].map((k) => [
      k,
      typeof raw[k] === "string" ? String(raw[k]).slice(0, 4000) : "",
    ]),
  );

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Revise los campos marcados.",
      values,
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  if (!(await verifyTurnstile(String(formData.get("cf-turnstile-response") ?? ""), ip))) {
    return {
      status: "error",
      message: "No pudimos confirmar la verificación de seguridad. Complétela de nuevo y vuelva a enviar.",
      values,
    };
  }

  const data = parsed.data;
  const solutionName = solutions.find((s) => s.slug === data.solucion)?.name ?? "Otro";

  const text = [
    `Nombre: ${data.nombre}`,
    `Empresa: ${data.empresa || "-"}`,
    `Correo: ${data.email}`,
    `Teléfono: ${data.telefono || "-"}`,
    `Solución de interés: ${solutionName}`,
    "",
    data.mensaje,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contacto] Resend no configurado. Mensaje recibido:\n" + text);
      return { status: "success", message: "Recibimos su mensaje. Le responderemos a la brevedad." };
    }
    console.error("[contacto] Faltan RESEND_API_KEY, CONTACT_TO_EMAIL o CONTACT_FROM_EMAIL.");
    return {
      status: "error",
      message: "No pudimos enviar su mensaje en este momento. Escríbanos directamente por correo.",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((t) => t.trim()),
      replyTo: data.email,
      subject: `Nuevo contacto web: ${solutionName} - ${data.nombre}`,
      text,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("[contacto] Error al enviar con Resend:", err);
    return {
      status: "error",
      message: "No pudimos enviar su mensaje en este momento. Intente de nuevo o escríbanos por correo.",
    };
  }

  return { status: "success", message: "Recibimos su mensaje. Le responderemos a la brevedad." };
}
