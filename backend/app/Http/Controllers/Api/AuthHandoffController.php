<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\AuthHandoffService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AuthHandoffController extends Controller
{
    public function issue(Request $request, AuthHandoffService $handoffs): JsonResponse
    {
        $token = $request->bearerToken();
        if (! $token) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        return response()->json(['data' => ['code' => $handoffs->issue($token)]])->header('Cache-Control', 'no-store');
    }

    public function exchange(Request $request, AuthHandoffService $handoffs): JsonResponse
    {
        $data = $request->validate(['code' => ['required', 'string', 'size:64', 'alpha_num']]);
        $token = $handoffs->consume($data['code']);

        if (! $token) {
            return response()->json(['message' => 'Invalid or expired sign-in code.'], 401)->header('Cache-Control', 'no-store');
        }

        return response()->json(['data' => ['token' => $token]])->header('Cache-Control', 'no-store');
    }
}
