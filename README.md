# Skale Mundi — tecnologiaskale.com

Sitio corporativo de Skale Mundi: ciberseguridad e infraestructura TI en Honduras.

| Entorno | Rama | URL | Worker de Cloudflare |
| --- | --- | --- | --- |
| Producción | `master` | https://tecnologiaskale.com | `skale-mundi-production` |
| Staging | `develop` | https://staging.tecnologiaskale.com (privado) | `skale-mundi-staging` |

Cada push a `develop` o `master` se despliega solo, con **Cloudflare Workers Builds**. GitHub Actions valida cada
pull request y no guarda ninguna credencial de Cloudflare.

---

## Stack

- **Next.js 16.5** (App Router, páginas estáticas) · **React 19.3** · **TypeScript**
- **Tailwind CSS 4.3** (tokens en `src/app/globals.css`)
- **Cloudflare Workers** con **OpenNext** (`@opennextjs/cloudflare`)
- Formulario: Server Action + **Zod** + **Resend** + **Cloudflare Turnstile**
- Fuentes Manrope e Inter alojadas en el propio sitio (`next/font`)

## Requisitos

- Node.js **24** (ver `.nvmrc`) y npm 11

## Desarrollo local

```bash
npm ci
cp .env.example .env.local   # trae claves de prueba de Turnstile que siempre aprueban
npm run dev                  # http://localhost:3000
```

| Script | Para qué |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run check` | Lint + TypeScript + build. Ejecútelo antes de abrir un PR |
| `npm run preview` | Compila con OpenNext y sirve el sitio en el runtime real de Cloudflare (workerd) en local. Copie antes `.dev.vars.example` a `.dev.vars` |
| `npm run cf:build:staging` / `cf:build:production` | Compilación para Cloudflare (la usa Workers Builds) |
| `npm run deploy:staging` / `deploy:production` | Despliegue (lo usa Workers Builds; no hace falta correrlo a mano) |

Sin `RESEND_API_KEY`, en desarrollo los mensajes del formulario se imprimen en la consola.

## Flujo de trabajo con Git

```
feature/mi-cambio  --PR-->  develop  (staging)  --PR-->  master  (producción)
```

1. Cree una rama desde `develop`: `git switch -c feature/nueva-seccion develop`.
2. Abra un pull request hacia `develop`. El CI debe pasar. Al fusionar, staging se actualiza solo.
3. Revise en https://staging.tecnologiaskale.com.
4. Abra un pull request de `develop` a `master`. Al fusionar, se publica producción.

---

## Puesta en marcha (una sola vez)

Siga los pasos en orden. Todos se hacen desde los paneles de GitHub, Namecheap y Cloudflare.

### 1. Repositorio en GitHub

1. Cree un repositorio **privado** (sin README, .gitignore ni licencia: ya existen aquí).
2. Suba las dos ramas:
   ```bash
   git remote add origin git@github.com:<usuario>/skale_mundi.git
   git push -u origin master
   git push -u origin develop
   ```
3. En **Settings → General**, deje `develop` como rama por defecto si quiere que los PR apunten ahí.
4. En **Settings → Code security**, active *Dependabot alerts*, *Dependabot security updates*, *Secret scanning* y *Push protection*.
5. Active la verificación en dos pasos (2FA) en su cuenta de GitHub.

### 2. Protección de ramas

En **Settings → Rules → Rulesets**, cree una regla para `master` y otra para `develop`:

- *Restrict deletions* y *Block force pushes*.
- *Require a pull request before merging* (en `master`, al menos 1 aprobación si hay más de una persona en el equipo).
- *Require status checks to pass*: agregue **`verify`** (el job de `.github/workflows/ci.yml`; aparece después del primer PR).
- *Require branches to be up to date before merging*.

### 3. Dominio: dejarlo en Namecheap y usar el DNS de Cloudflare

El dominio **sigue registrado y pagándose en Namecheap**. Solo cambia quién responde el DNS.

1. Cree una cuenta en Cloudflare con 2FA activada.
2. **Add a domain** → `tecnologiaskale.com` → plan Free. Cloudflare importa los registros DNS que encuentra.
3. Revise la lista importada. Si usa correo con este dominio, confirme que estén los registros **MX**, **SPF (TXT)**, **DKIM** y **DMARC**. Si falta alguno, cópielo desde Namecheap (*Advanced DNS*) **antes** de cambiar los nameservers.
4. En Namecheap: **Domain List → Manage → Nameservers → Custom DNS** y pegue los dos nameservers que le da Cloudflare.
5. Espere a que Cloudflare marque el dominio como **Active** (suele tardar de minutos a unas horas).
6. En Cloudflare **DNS → Settings**, active **DNSSEC** y copie el registro DS en Namecheap (*Advanced DNS → DNSSEC*).

> Una configuración "parcial" por CNAME sin cambiar nameservers exige el plan Business y no permite dominios propios en Workers. Por eso se usa el cambio de nameservers.

### 4. Seguridad del dominio en Cloudflare

- **SSL/TLS → Overview**: *Full (strict)*.
- **SSL/TLS → Edge Certificates**: *Always Use HTTPS* activado y *Minimum TLS Version* 1.2.
- **Security → Bots**: *Bot Fight Mode* activado.
- **Security → WAF → Managed rules**: active el conjunto gratuito.
- **Security → WAF → Rate limiting rules**, nueva regla:
  - Si `Request Method` es `POST` **y** `URI Path` es igual a `/contacto`
  - Límite: 5 solicitudes cada 10 segundos por IP → acción **Block**.

### 5. Turnstile (antispam del formulario)

1. **Turnstile → Add widget**: nombre `skale-mundi`, hostnames `tecnologiaskale.com` y `staging.tecnologiaskale.com`, modo *Managed*.
2. Guarde la **Site Key** (pública) y la **Secret Key** (secreta). Las usará en los pasos 7 y 8.

### 6. Resend (envío del formulario)

1. Cree una cuenta en Resend y agregue el dominio `tecnologiaskale.com`.
2. Copie en Cloudflare DNS los registros que indica Resend (SPF, DKIM y, recomendado, DMARC).
3. Cuando el dominio aparezca verificado, cree una **API key** con permiso *Sending access* solo para ese dominio.

### 7. Worker de staging (rama `develop`)

**Workers & Pages → Create → Import a repository** → autorice la app de Cloudflare en GitHub **solo para este repositorio**.

| Campo | Valor |
| --- | --- |
| Project / Worker name | `skale-mundi-staging` (debe coincidir con `wrangler.jsonc`) |
| Production branch | `develop` |
| Build command | `npm run cf:build:staging` |
| Deploy command | `npm run deploy:staging` |
| Non-production branch builds | Desactivado |

**Build variables** (Settings → Build → Variables and secrets):

| Variable | Valor |
| --- | --- |
| `NODE_VERSION` | `24` |
| `NEXT_PUBLIC_SITE_ENV` | `staging` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | la Site Key de Turnstile |

**Secretos del Worker** (Settings → Variables and secrets → tipo *Secret*):

| Secreto | Valor |
| --- | --- |
| `RESEND_API_KEY` | la API key de Resend |
| `TURNSTILE_SECRET_KEY` | la Secret Key de Turnstile |

`CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL` ya vienen en `wrangler.jsonc` porque no son secretos.

**Proteja staging con Cloudflare Access** (Zero Trust → Access → Applications → *Self-hosted*):
dominio `staging.tecnologiaskale.com`, política *Allow* con los correos del equipo y método *One-time PIN*.
Además, staging nunca se indexa: envía `X-Robots-Tag: noindex` y su `robots.txt` bloquea todo.

### 8. Worker de producción (rama `master`)

Repita el paso 7 con estos valores:

| Campo | Valor |
| --- | --- |
| Project / Worker name | `skale-mundi-production` |
| Production branch | `master` |
| Build command | `npm run cf:build:production` |
| Deploy command | `npm run deploy:production` |
| Non-production branch builds | Desactivado |

Build variables: `NODE_VERSION=24` y `NEXT_PUBLIC_TURNSTILE_SITE_KEY`. **No** defina `NEXT_PUBLIC_SITE_ENV`.
Secretos: `RESEND_API_KEY` y `TURNSTILE_SECRET_KEY`.

El despliegue asigna `tecnologiaskale.com` y `www.tecnologiaskale.com` al Worker. `www` redirige a la raíz con un 301.

### 9. Después del primer despliegue

- Abra https://tecnologiaskale.com y envíe un mensaje de prueba desde `/contacto`.
- Registre el sitio en **Google Search Console** (verificación por DNS desde Cloudflare) y envíe `https://tecnologiaskale.com/sitemap.xml`.
- Si quiere más protección, envíe el dominio a la lista de precarga HSTS (https://hstspreload.org). El sitio ya envía la cabecera necesaria. Hágalo solo cuando todos los subdominios funcionen con HTTPS.

---

## Variables de entorno

| Variable | Dónde | Tipo | Uso |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_ENV` | Build (solo staging) | Pública | `staging` activa `noindex` y bloquea `robots.txt` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Build | Pública | Muestra el widget de Turnstile |
| `TURNSTILE_SECRET_KEY` | Secreto del Worker | Secreta | Verifica Turnstile en el servidor |
| `RESEND_API_KEY` | Secreto del Worker | Secreta | Envía el formulario |
| `CONTACT_TO_EMAIL` | `wrangler.jsonc` | Normal | Destinatarios, separados por coma |
| `CONTACT_FROM_EMAIL` | `wrangler.jsonc` | Normal | Remitente de un dominio verificado en Resend |

Las variables `NEXT_PUBLIC_*` se incrustan al compilar: si las cambia, vuelva a desplegar.

## Decisiones técnicas

- **OpenNext en vez de vinext:** mantiene la compilación real de Next.js con la que se probó el sitio y aloja las fuentes en el propio dominio (sin enviar la IP de los visitantes a Google).
- **Cache Components desactivado:** todas las páginas son estáticas y OpenNext todavía no soporta por completo Cache Components. Las páginas se generan al compilar y se sirven desde la caché de *static assets* de Workers, sin R2 ni KV (`open-next.config.ts`). Si en el futuro hay contenido que se revalida (ISR), cambie a la caché R2.
- **Sin `proxy.ts`:** las soluciones inexistentes devuelven 404 real con `dynamicParams = false`.
- **Scripts de instalación aprobados:** `package.json > allowScripts` aprueba solo `esbuild` y `workerd` en versiones exactas. Si Dependabot los actualiza, ejecute `npm install-scripts approve <paquete>` en ese PR.

## Estructura

| Ruta | Archivo |
| --- | --- |
| `/` | `src/app/page.tsx` |
| `/soluciones`, `/soluciones/[slug]` | `src/app/soluciones/` (contenido en `src/lib/solutions.ts`) |
| `/nosotros` | `src/app/nosotros/page.tsx` |
| `/contacto` | `src/app/contacto/` (formulario, Server Action y Turnstile) |
| `/terminos`, `/privacidad`, `/cookies` | páginas legales |
| SEO | `sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`, `icon.svg`, JSON-LD |
| Despliegue | `wrangler.jsonc`, `open-next.config.ts` |
| CI | `.github/workflows/ci.yml`, `.github/dependabot.yml` |

Datos de la empresa (correo, teléfono, razón social): `src/lib/site.ts`.

## Cookies y analítica

Hoy no hay cookies de medición. Si agrega analítica, cárguela solo cuando `getConsent()?.analytics === true`
(`src/components/cookie-consent.tsx`) y actualice la tabla de `/cookies`.
