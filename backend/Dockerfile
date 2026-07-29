
FROM node:18

WORKDIR /app

COPY backend/package.json .
RUN npm install

COPY backend/. .
COPY VERSION.txt /app/VERSION.txt

EXPOSE 3000
CMD ["node", "server.js"]

