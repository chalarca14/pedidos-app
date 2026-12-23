# imagen base con Node LTS
FROM node:24-slim
# carpeta de trabajo
WORKDIR /app
# primero las dependencias (aprovecha la caché)
COPY package*.json ./
# instala las versiones exactas
RUN npm ci
# copia el código
COPY . .
# compila y quita lo de desarrollo
RUN npm run build && npm prune --omit=dev
# no ejecutar como administrador
USER node
CMD ["npm", "start"]