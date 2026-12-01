<?php
declare(strict_types=1);
namespace App\Services;

use GuzzleHttp\Client;
use Psr\Container\ContainerInterface;

class DataService
{
    private Client $client;
    public function __construct(ContainerInterface $c)
    {
        $base = $_ENV['DATA_SERVICE_URL'] ?? 'http://webdatos/';
        $this->client = new Client(['base_uri' => $base, 'timeout' => 10]);
    }

    public function get(string $path, array $query = []): array
    {
        $res = $this->client->get($path, ['query' => $query]);
        return json_decode((string)$res->getBody(), true) ?? [];
    }

    public function post(string $path, array $body = []): array
    {
        $res = $this->client->post($path, ['json' => $body]);
        return json_decode((string)$res->getBody(), true) ?? [];
    }

    public function put(string $path, array $body = []): array
    {
        $res = $this->client->put($path, ['json' => $body]);
        return json_decode((string)$res->getBody(), true) ?? [];
    }

    public function delete(string $path): array
    {
        $res = $this->client->delete($path);
        return json_decode((string)$res->getBody(), true) ?? [];
    }
}
