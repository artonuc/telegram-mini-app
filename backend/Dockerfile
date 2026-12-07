
FROM node:18

WORKDIR /api

RUN apt-get update && apt-get install -y wget

COPY package.json package-lock.json* ./

RUN npm ci

COPY . .

RUN chown -R node:node /api

USER node

EXPOSE 3333

CMD ["npm", "run", "start"]
