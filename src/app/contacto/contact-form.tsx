"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useId, useRef } from "react";
import { sendContact, type ContactState } from "./actions";
import { solutions } from "@/lib/solutions";
import { CheckIcon } from "@/components/icons";
import { Turnstile } from "./turnstile";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

const initial: ContactState = { status: "idle" };

const inputCls =
  "mt-2 block w-full rounded-md border border-line-strong bg-white px-3.5 py-3 text-ink placeholder:text-ink-subtle transition-colors focus:border-milan focus:outline-none focus:ring-2 focus:ring-cyan/40 aria-[invalid=true]:border-red-600";

export function ContactFormWithParams() {
  const params = useSearchParams();
  const pre = params.get("solucion") ?? "";
  const valid = solutions.some((s) => s.slug === pre) ? pre : "";
  return <ContactForm defaultSolution={valid} />;
}

export function ContactForm({ defaultSolution = "" }: { defaultSolution?: string }) {
  const [state, action, pending] = useActionState(sendContact, initial);
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const err = (name: keyof NonNullable<ContactState["fieldErrors"]>) => state.fieldErrors?.[name]?.[0];
  const v = (name: string) => state.values?.[name] ?? "";
  const formRef = useRef<HTMLFormElement>(null);

  // After a failed submit, move focus to the first invalid field.
  useEffect(() => {
    if (state.status === "error") {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-md border border-line bg-light p-8">
        <CheckIcon className="h-8 w-8 text-cyan-deep" />
        <h2 className="mt-4 text-heading-sm font-semibold">Mensaje enviado</h2>
        <p className="mt-2 text-ink-muted">{state.message}</p>
      </div>
    );
  }

  const field = (name: keyof NonNullable<ContactState["fieldErrors"]>) => ({
    id: id(name),
    name,
    "aria-invalid": err(name) ? true : undefined,
    "aria-describedby": err(name) ? id(`${name}-error`) : undefined,
  });

  const errorText = (name: keyof NonNullable<ContactState["fieldErrors"]>) =>
    err(name) ? (
      <p id={id(`${name}-error`)} className="mt-1.5 text-sm text-red-700">
        {err(name)}
      </p>
    ) : null;

  return (
    <form ref={formRef} action={action} noValidate className="space-y-6">
      {state.status === "error" && state.message ? (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-[0.9375rem] text-red-800">
          {state.message}
        </p>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={id("nombre")} className="text-[0.9375rem] font-medium">
            Nombre
          </label>
          <input {...field("nombre")} defaultValue={v("nombre")} type="text" autoComplete="name" required maxLength={100} className={inputCls} />
          {errorText("nombre")}
        </div>
        <div>
          <label htmlFor={id("empresa")} className="text-[0.9375rem] font-medium">
            Empresa <span className="font-normal text-ink-subtle">(opcional)</span>
          </label>
          <input {...field("empresa")} defaultValue={v("empresa")} type="text" autoComplete="organization" maxLength={120} className={inputCls} />
          {errorText("empresa")}
        </div>
        <div>
          <label htmlFor={id("email")} className="text-[0.9375rem] font-medium">
            Correo de trabajo
          </label>
          <input
            {...field("email")}
            defaultValue={v("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="off"
            spellCheck={false}
            required
            maxLength={160}
            className={inputCls}
          />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor={id("telefono")} className="text-[0.9375rem] font-medium">
            Teléfono <span className="font-normal text-ink-subtle">(opcional)</span>
          </label>
          <input {...field("telefono")} defaultValue={v("telefono")} type="tel" inputMode="tel" autoComplete="tel" maxLength={30} className={inputCls} />
          {errorText("telefono")}
        </div>
      </div>

      <div>
        <label htmlFor={id("solucion")} className="text-[0.9375rem] font-medium">
          ¿Sobre qué quiere hablar?
        </label>
        <select {...field("solucion")} required defaultValue={v("solucion") || defaultSolution} className={`${inputCls} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23101C32%22 stroke-width=%221.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.25rem] bg-[right_0.75rem_center] bg-no-repeat pr-10`}>
          <option value="" disabled>
            Seleccione una opción
          </option>
          {solutions.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
          <option value="otro">Otro tema</option>
        </select>
        {errorText("solucion")}
      </div>

      <div>
        <label htmlFor={id("mensaje")} className="text-[0.9375rem] font-medium">
          Mensaje
        </label>
        <textarea
          {...field("mensaje")}
          defaultValue={v("mensaje")}
          rows={5}
          required
          maxLength={4000}
          placeholder="Describa brevemente su situación o lo que necesita."
          className={`${inputCls} resize-y`}
        />
        {errorText("mensaje")}
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>No completar</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            {...field("privacidad")}
            defaultChecked={v("privacidad") === "on"}
            type="checkbox"
            required
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-line-strong accent-milan"
          />
          <label htmlFor={id("privacidad")} className="text-[0.9375rem] text-ink-muted">
            Acepto que Skale Mundi use mis datos para responder a esta solicitud, según la{" "}
            <Link href="/privacidad" className="link-underline">
              política de privacidad
            </Link>
            .
          </label>
        </div>
        {errorText("privacidad")}
      </div>

      {TURNSTILE_SITE_KEY ? <Turnstile siteKey={TURNSTILE_SITE_KEY} resetKey={state} /> : null}

      <button type="submit" disabled={pending} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
        {pending ? "Enviando..." : "Enviar mensaje"}
      </button>
    </form>
  );
}
