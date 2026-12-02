FROM php:8.5.12-apache
WORKDIR /var/www/html

RUN a2dismod mpm_event mpm_worker || true \
    && a2enmod mpm_prefork rewrite actions
RUN docker-php-ext-install pdo pdo_mysql mysqli

COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

COPY ./Data/composer.json ./

RUN apt-get update && apt-get install -y --no-install-recommends zip unzip git \
    && rm -rf /var/lib/apt/lists/*

RUN composer install --no-interaction --prefer-dist

COPY ./Data/src ./src
COPY ./Data/public ./public
COPY ./Data/bin ./bin
COPY ./db_dump/scripts.sql ./db_dump/scripts.sql

RUN composer dump-autoload --optimize

RUN rm -f /etc/apache2/mods-enabled/mpm_event.* /etc/apache2/mods-enabled/mpm_worker.* \
    && a2enmod mpm_prefork \
    && sed -i 's/DocumentRoot.*$/DocumentRoot \/var\/www\/html\/public/' /etc/apache2/sites-enabled/000-default.conf \
    && sed -i 's/AllowOverride None/AllowOverride All/' /etc/apache2/apache2.conf \
    && echo 'variables_order = "EGPCS"' > /usr/local/etc/php/conf.d/env.ini

CMD ["sh", "-c", "PORT=${PORT:-80}; sed -ri \"s/^Listen [0-9]+/Listen ${PORT}/\" /etc/apache2/ports.conf && sed -ri \"s/<VirtualHost \\*:[0-9]+>/<VirtualHost *:${PORT}>/\" /etc/apache2/sites-enabled/000-default.conf && exec apache2-foreground"]
