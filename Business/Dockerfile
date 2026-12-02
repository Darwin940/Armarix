FROM php:8.5.12-apache
WORKDIR /var/www/html

RUN a2enmod rewrite actions

COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

COPY ./Business/composer.json ./Business/composer.lock ./

RUN apt-get update && apt-get install -y --no-install-recommends zip unzip git \
    && rm -rf /var/lib/apt/lists/*

RUN composer install --no-dev --no-interaction --prefer-dist --no-autoloader

COPY ./Business/src ./src
COPY ./Business/public ./public

RUN composer dump-autoload --optimize --no-dev

RUN sed -i 's/DocumentRoot.*$/DocumentRoot \/var\/www\/html\/public/' /etc/apache2/sites-enabled/000-default.conf \
    && sed -i 's/AllowOverride None/AllowOverride All/' /etc/apache2/apache2.conf \
    && echo 'variables_order = "EGPCS"' > /usr/local/etc/php/conf.d/env.ini

CMD ["sh", "-c", "PORT=${PORT:-80}; sed -ri \"s/^Listen [0-9]+/Listen ${PORT}/\" /etc/apache2/ports.conf && sed -ri \"s/<VirtualHost \\*:[0-9]+>/<VirtualHost *:${PORT}>/\" /etc/apache2/sites-enabled/000-default.conf && exec apache2-foreground"]
