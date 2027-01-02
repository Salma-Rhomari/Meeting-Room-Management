# Image de base : PHP
FROM php:8.5-cli

# Outils système et driver PostgreSQL
RUN apt-get update && apt-get install -y git unzip libpq-dev \
    && docker-php-ext-install pdo_pgsql

# Composer et Node.js, copiés depuis leurs images officielles
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
COPY --from=node:22-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=node:22-slim /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm

WORKDIR /var/www

# Dépendances d'abord, pour profiter du cache Docker
COPY composer.json composer.lock ./
RUN composer install --no-scripts --no-autoloader
COPY package.json package-lock.json ./
RUN npm ci

# Code du projet, puis compilation de React
COPY . .
RUN composer dump-autoload && npm run build

EXPOSE 8000
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000", "--no-reload"]