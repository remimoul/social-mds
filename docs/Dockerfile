FROM hugomods/hugo:exts-0.143.0 as build

# Install necessary tools and upgrade packages in one layer
RUN apk add --no-cache curl git nodejs npm wget \
    && apk upgrade --no-cache --ignore alpine-baselayout \
    && curl https://htmltest.wjdp.uk | sh -s -- -b /usr/local/bin

WORKDIR /app
COPY . .
RUN mkdir -p themes/hugo-theme-relearn
RUN git clone --depth 1 https://github.com/McShelby/hugo-theme-relearn.git themes/hugo-theme-relearn

RUN hugo -d public/


# Build docker image
FROM nginxinc/nginx-unprivileged:1.27-alpine3.20

COPY --from=build /app/public/ /usr/share/nginx/html

CMD ["nginx", "-g", "daemon off;"]

USER 1001
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 CMD curl -f -s localhost:8080 || exit 1
