<?php

namespace App\Http\Controllers;

use App\Http\Requests\ImportExcelRequest;
use App\Services\ImportExcelService;
use Inertia\Inertia;

class ImportController extends Controller
{
    protected $importService;

    public function __construct(ImportExcelService $importService)
    {
        $this->importService = $importService;
    }

    public function index()
    {
        return Inertia::render('Imports/Index');
    }

    public function importAll(ImportExcelRequest $request)
    {
        $creneaux = $request->creneaux();

        session()->forget(['planning_generated', 'verification_completed']);

        $result = $this->importService->importWorkbook(
            $request->file('import_file')
        );

        if (empty($result['errors'])) {
            session([
                'date_soutenance' => $request->date_soutenance,
                'creneaux' => $creneaux,
            ]);
        }

        return Inertia::render('Imports/Result', [
            'title' => 'Resultat Importation',
            'result' => $result,
        ]);
    }
}
