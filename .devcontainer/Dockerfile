FROM mcr.microsoft.com/devcontainers/javascript-node:latest

USER root
RUN apt-get update && apt-get install -y \
    git \
    curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
RUN chown -R node:node /app

USER node

RUN mkdir -p /home/node/.npm-global \
    && npm config set prefix /home/node/.npm-global

ENV DOCKER_HOST=unix:///var/run/user/1000/docker.sock

ENV PATH=/home/node/.npm-global/bin:$PATH