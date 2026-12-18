<?php

beforeEach(function () {
    $this->app->detectEnvironment(fn () => 'production');
    config(['app.url' => 'https://portfolio.studiobeyam.net']);
});

test('production redirects plain HTTP requests to HTTPS', function () {
    $response = $this->get('http://portfolio.studiobeyam.net/');

    $response->assertRedirect('https://portfolio.studiobeyam.net/');
    $response->assertStatus(301);
});

test('production HTTPS responses include security headers', function () {
    $response = $this->get('https://portfolio.studiobeyam.net/');

    $response->assertOk();
    $response->assertHeader('Strict-Transport-Security', 'max-age=31536000');
    $response->assertHeader('X-Content-Type-Options', 'nosniff');
    $response->assertHeader('X-Frame-Options', 'DENY');
    $response->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    $response->assertHeader('Permissions-Policy');
    $response->assertHeader('Content-Security-Policy');
});
