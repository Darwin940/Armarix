FROM php:8.5.12-apache
WORKDIR /var/www/html

RUN a2enmod rewrite actions
RUN docker-php-ext-install pdo pdo_mysql mysqli

COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

COPY ./Data/composer.json ./

RUN apt-get update && apt-get install -y --no-install-recommends zip unzip git \
    && rm -rf /var/lib/apt/lists/*

RUN composer install --no-interaction --prefer-dist

COPY ./Data/src ./src
COPY ./Data/public ./public

RUN composer dump-autoload --optimize

RUN sed -i 's/DocumentRoot.*$/DocumentRoot \/var\/www\/html\/public/' /etc/apache2/sites-enabled/000-default.conf \
    && sed -i 's/AllowOverride None/AllowOverride All/' /etc/apache2/apache2.conf
