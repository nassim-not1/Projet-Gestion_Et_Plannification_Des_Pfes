<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            'csrfToken' => csrf_token(),
            'currentRoute' => $request->route()?->getName(),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'workflow' => [
                'importCompleted' => fn () => (bool) $request->session()->get('import_completed', false),
                'affectationCompleted' => fn () => (bool) $request->session()->get('affectation_generated', false),
                'planningGenerated' => fn () => (bool) $request->session()->get('planning_generated', false),
                'verificationCompleted' => fn () => (bool) $request->session()->get('verification_completed', false),
            ],
            'urls' => [
                'imports' => route('imports.index'),
                'importsAll' => route('imports.all'),
                'affectationsGenerate' => route('affectations.generate'),
                'planningGenerate' => route('planning.generate'),
                'verification' => route('verification.index'),
                'dashboard' => route('dashboard.index'),
                'export' => route('export.index'),
                'documentsPlanning' => route('documents.planning'),
                'documentsAffectations' => route('documents.affectations'),
                'documentsPvs' => route('documents.pvs'),
            ],
        ]);
    }
}
