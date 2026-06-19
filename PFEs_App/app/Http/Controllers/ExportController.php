<?php

namespace App\Http\Controllers;

use App\Models\Soutenance;
use Inertia\Inertia;

class ExportController extends Controller
{
    public function index()
    {
        $totalSoutenances = Soutenance::count();
        $planningGenerated = $totalSoutenances > 0;
        $verificationCompleted = session('verification_completed', false);

        return Inertia::render('Export/Index', compact(
            'totalSoutenances',
            'planningGenerated',
            'verificationCompleted'
        ));
    }
}
