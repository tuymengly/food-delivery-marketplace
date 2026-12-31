<?php

namespace Tests\Feature;

use App\Models\User;
use App\Notifications\OtpCodeNotification;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Tests\TestCase;

class PublicEmailVerificationTest extends TestCase
{
    use RefreshDatabase;

    public function test_unverified_public_user_must_verify_before_receiving_a_token(): void
    {
        Notification::fake();
        $user = User::factory()->unverified()->create(['role' => 'customer']);
        $challenge = $this->postJson('/api/login', [
            'email' => $user->email,
            'password' => 'password',
        ])->assertOk()->assertJsonMissingPath('data.token')->json('data');

        $this->assertSame(0, $user->tokens()->count());
        $notification = Notification::sent($user, OtpCodeNotification::class)->first();
        $this->assertNotNull($notification);
        $this->postJson('/api/auth/otp/verify', [
            'challenge_token' => $challenge['challenge_token'],
            'purpose' => $challenge['purpose'],
            'code' => $notification->code(),
        ])->assertOk()->assertJsonStructure(['data' => ['token']]);
        $this->assertNotNull($user->fresh()->email_verified_at);
    }

    public function test_unavailable_production_mail_does_not_create_an_account(): void
    {
        $this->app->instance('env', 'production');
        config(['mail.default' => 'log']);
        try {
            $this->postJson('/api/register', [
                'name' => 'New Customer',
                'email' => 'new@example.test',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ])->assertStatus(503);
            $this->assertDatabaseMissing('users', ['email' => 'new@example.test']);
        } finally {
            $this->app->instance('env', 'testing');
        }
    }
}
