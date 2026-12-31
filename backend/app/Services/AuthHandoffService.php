<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Str;
use Throwable;

class AuthHandoffService
{
    private const LIFETIME_SECONDS = 90;

    public function issue(string $token): string
    {
        $code = Str::random(64);
        Cache::put($this->key($code), Crypt::encryptString($token), self::LIFETIME_SECONDS);

        return $code;
    }

    public function consume(string $code): ?string
    {
        $key = $this->key($code);
        $encrypted = Cache::get($key);

        // add() claims the code atomically across instances using the shared cache.
        if (! is_string($encrypted) || ! Cache::add($key.':claimed', true, self::LIFETIME_SECONDS)) {
            return null;
        }

        Cache::forget($key);

        try {
            return Crypt::decryptString($encrypted);
        } catch (Throwable) {
            return null;
        }
    }

    private function key(string $code): string
    {
        return 'auth-handoff:'.hash('sha256', $code);
    }
}
