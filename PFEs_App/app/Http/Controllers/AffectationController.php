<?php

namespace App\Http\Controllers;

use App\Models\Soutenance;
use App\Services\AffectationService;
use Inertia\Inertia;

class AffectationController extends Controller
{

    public function generate(AffectationService $affectationService)
    {
        session()->forget(['affectation_generated', 'planning_generated', 'verification_completed']);
        Soutenance::query()->delete();

        $result = $affectationService->affecterEncadrants();

        if (empty($result['errors']) && (($result['affected'] ?? 0) > 0)) {
            session(['affectation_generated' => true]);
        }

        return Inertia::render('Affectations/Result', [
            'result' => $result,
        ]);
    }
}
