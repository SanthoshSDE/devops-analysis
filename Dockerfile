# The setup instructions
FROM node:22-alpine

ARG NODE_ENV

# LABEL

# Filesystem & Environment
WORKDIR /usr/src/app

COPY . /usr/src/app

# ADD
ENV NODE_ENV=${NODE_ENV}
ENV PORT=5000
ENV DATABASE_URI=${DATABASE_URI}

# Execution & Installation
RUN npm ci --omit=dev

RUN addgroup -S app
RUN adduser -S app -G app
RUN chown -R app:app /usr/src/app

USER app

EXPOSE 5000

# VOLUME .:/usr/src/app

# The Starting Line(Execution)

# ENTRYPOINT
CMD ["npm","run","watch"]

# Advanced Configuration

# USER
# HEALTHCHECK
# ONBUILD
# SHELL