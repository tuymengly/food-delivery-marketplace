<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Socialite\Facades\Socialite;
use Tests\TestCase;

class AuthHandoffTest extends TestCase
{
    use RefreshDatabase;

    public function test_handoff_requires_authentication_and_can_only_be_exchanged_once(): void
    {
        $this->postJson('/api/auth/handoff')->assertUnauthorized();

        $user = User::factory()->create();
        $token = $user->createToken('auth_token')->plainTextToken;
        $code = $this->withToken($token)->postJson('/api/auth/handoff')
            ->assertOk()->json('data.code');
        $this->assertNotSame($token, $code);

        $this->flushHeaders();
        $this->postJson('/api/auth/handoff/exchange', ['code' => $code])
            ->assertOk()->assertJsonPath('data.token', $token);
        $this->postJson('/api/auth/handoff/exchange', ['code' => $code])->assertUnauthorized();
    }

    public function test_google_callback_rejects_missing_or_mismatched_session_state(): void
    {
        config(['services.google.client_id' => 'test', 'services.google.client_secret' => 'test']);
        Socialite::shouldReceive('driver')->never();

        $this->get('/api/auth/google/callback?state=untrusted')
            ->assertRedirect()->assertRedirectContains('google_error=invalid_state');
        $this->withSession(['google_oauth_state' => 'expected', 'google_oauth_role' => 'restaurant'])
            ->get('/api/auth/google/callback?state=wrong')
            ->assertRedirect()->assertRedirectContains('google_error=invalid_state');
    }
}
