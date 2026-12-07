# Reglas de trabajo

- Responder en español y corto. El dueño trabaja solo desde el celular.
- Todo cambio va en la rama de trabajo → PR → fusión squash a main.
- Antes de abrir cada PR: `git fetch origin main` y fusionar o rebasar `origin/main` en la rama de trabajo; revisar con `git diff origin/main --stat` que solo salgan los archivos propios. Nunca fusionar un PR desde una rama desactualizada: puede borrar cambios recientes de otras sesiones (pasó el 30-nov en Pedidos-Mar-n-).
