<?php

namespace Tests\Feature;

// use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    public function test_the_api_root_returns_service_information(): void
    {
        $response = $this->get('/');

        $response->assertOk()->assertExactJson([
            'service' => 'Food Delivery Marketplace API',
            'status' => 'ok',
            'health' => '/up',
        ]);
    }
}
