<?php

namespace App\Http\Controllers;

use App\Models\Salle;
use App\Services\PlanningService;
use Inertia\Inertia;

class PlanningController extends Controller
{
    public function generate(PlanningService $planningService)
    {
        $dateDebut = session('date_soutenance');
        $creneaux = session('creneaux');
        $salles = Salle::where('disponible', true)
            ->orderBy('nom')
            ->get();

        if (!$dateDebut || $salles->isEmpty() || empty($creneaux)) {
            session()->forget(['planning_generated', 'verification_completed']);

            return Inertia::render('Planning/Result', [
                'result' => [
                    'created' => 0,
                    'errors' => [
                        "La date de debut, les salles disponibles ou les creneaux ne sont pas disponibles. Veuillez refaire l'importation."
                    ],
                    'warnings' => [],
                    'planning' => [],
                    'repartition_profs' => [],
                    'repartition_filieres' => [],
                ],
            ]);
        }

        session()->forget('verification_completed');

        $result = $planningService->generer($dateDebut, $salles, $creneaux);

        if (empty($result['errors']) && (($result['created'] ?? 0) > 0)) {
            session(['planning_generated' => true]);
        } else {
            session()->forget('planning_generated');
        }

        return Inertia::render('Planning/Result', [
            'result' => $result,
        ]);
    }
}
