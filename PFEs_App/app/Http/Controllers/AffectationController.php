<?php

namespace App\Http\Controllers;

use App\Models\Soutenance;
use App\Services\AffectationService;
use Inertia\Inertia;

class AffectationController extends Controller
{

    public function generate(AffectationService $affectationService)
    {
        session()->forget(['planning_generated', 'verification_completed']);
        Soutenance::query()->delete();

        $result = $affectationService->affecterEncadrants();

        return Inertia::render('Affectations/Result', [
            'result' => $result,
        ]);
    }
}
