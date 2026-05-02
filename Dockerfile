# Usa la versión de Node que definiste en tu package.json
FROM node:22-slim

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos de configuración de dependencias
COPY package.json package-lock.json* ./

# Instalar dependencias (incluye better-sqlite3)
RUN npm install

# Copiar el resto del código
COPY . .

# Construir la aplicación Astro para producción
RUN npm run build

# Exponer el puerto por defecto de Astro (Easypanel usará este)
ENV HOST=0.0.0.0
ENV PORT=4321
EXPOSE 4321

# Configurar volúmenes para que Easypanel conserve la base de datos y las imágenes subidas entre reinicios
VOLUME ["/app/public/uploads"]

# Comando para iniciar el servidor de Astro en modo standalone
CMD ["node", "./dist/server/entry.mjs"]
