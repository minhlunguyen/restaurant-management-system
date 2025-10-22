FROM node:16-alpine as build
RUN apk add --no-cache imagemagick && \
    apk add --no-cache --virtual .build-deps bash build-base python3
WORKDIR /src
COPY package*.json ./
COPY . .
RUN npm install
RUN npm run build
RUN apk del .build-deps


FROM node:16-alpine
RUN apk add --no-cache imagemagick && \
    apk add --no-cache --virtual .build-deps bash build-base python3
ENV PHANTOMJS_VERSION=2.1.1
ENV PHANTOMJS_PATH=/usr/local/bin/phantomjs
RUN apk update && apk add --no-cache fontconfig ttf-dejavu curl curl-dev && \
    cd /tmp && curl -Ls https://github.com/dustinblackman/phantomized/releases/download/${PHANTOMJS_VERSION}/dockerized-phantomjs.tar.gz | tar xz && \
    cp -R lib lib64 / && \
    cp -R usr/lib/x86_64-linux-gnu /usr/lib && \
    cp -R usr/share /usr/share && \
    cp -R etc/fonts /etc && \
    curl -k -Ls https://bitbucket.org/ariya/phantomjs/downloads/phantomjs-${PHANTOMJS_VERSION}-linux-x86_64.tar.bz2 | tar -jxf - && \
    cp phantomjs-2.1.1-linux-x86_64/bin/phantomjs /usr/local/bin/phantomjs
WORKDIR /app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=5000
COPY package*.json ./
RUN npm install --production
COPY --from=build /src/build .
RUN apk del .build-deps

EXPOSE 5000
CMD ["npm", "start"]
