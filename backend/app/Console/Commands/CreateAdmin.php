<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class CreateAdmin extends Command
{
    protected $signature = 'portfolio:create-admin';
    protected $description = 'Crée (ou met à jour) le compte administrateur du portfolio';

    public function handle(): int
    {
        $name = $this->ask('Nom');
        $email = $this->ask('Email');
        $password = $this->secret('Mot de passe (12 caractères minimum)');

        $v = Validator::make(compact('name', 'email', 'password'), [
            'name' => 'required|string|max:100',
            'email' => 'required|email',
            'password' => 'required|string|min:12',
        ]);
        if ($v->fails()) {
            foreach ($v->errors()->all() as $e) {
                $this->error($e);
            }
            return self::FAILURE;
        }

        User::updateOrCreate(['email' => $email], ['name' => $name, 'password' => Hash::make($password)]);
        $this->info('Compte administrateur enregistré.');
        return self::SUCCESS;
    }
}
