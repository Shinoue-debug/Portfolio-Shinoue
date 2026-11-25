<?php

return [
    // Assistant Shinoue AI : la clé n'est lue que côté serveur, jamais exposée au navigateur.
    'llm' => [
        'key' => env('LLM_API_KEY'),
        'model' => env('LLM_MODEL', 'claude-sonnet-5-5'),
        'url' => env('LLM_API_URL', 'https://api.anthropic.com/v1/messages'),
    ],
];
