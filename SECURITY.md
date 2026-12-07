# Política de seguridad

Si encuentra una vulnerabilidad en tecnologiaskale.com, escriba a **contacto@tecnologiaskale.com** con el asunto
"Reporte de seguridad". No abra un issue público.

Incluya, si es posible: la URL afectada, los pasos para reproducirla y el impacto que observó. Confirmaremos la
recepción y le mantendremos informado mientras se corrige.

## Reglas del repositorio

- Ningún secreto (API keys, tokens, `.env`, `.dev.vars`) se sube a git. Los secretos viven en Cloudflare.
- Todo cambio llega a `develop` y `master` por pull request con el CI en verde.
- Las dependencias se actualizan con Dependabot y se revisan antes de fusionar.
