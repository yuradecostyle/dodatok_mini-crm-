<?php

namespace App\Http\Controllers;

use App\Models\Account;
use App\Models\Category;
use App\Models\Counterparty;
use App\Models\Deal;
use App\Models\Lead;
use App\Models\Project;
use App\Models\Routine;
use App\Models\Setting;
use App\Models\Settlement;
use App\Models\Source;
use App\Models\Task;
use App\Models\Transaction;
use App\Models\Transfer;
use App\Models\Utility;
use App\Services\Fx;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ApiController extends Controller
{
    /** Ресурси, доступні через універсальний CRUD. */
    private function resources(): array
    {
        $date = 'nullable|date_format:Y-m-d';

        return [
            'leads' => [Lead::class, [
                'name' => 'required|string|max:255',
                'contact' => 'nullable|string|max:255',
                'request' => 'nullable|string|max:5000',
                'source_id' => 'nullable|integer|exists:sources,id',
                'status' => ['required', Rule::in(Lead::STATUSES)],
                'currency' => ['nullable', Rule::in(Fx::CODES)],
                'amount' => 'nullable|numeric|min:0',
                'date' => 'required|date_format:Y-m-d',
                'next_date' => $date,
                'note' => 'nullable|string|max:5000',
            ]],
            'deals' => [Deal::class, [
                'lead_id' => 'nullable|integer|exists:leads,id',
                'title' => 'required|string|max:255',
                'client' => 'required|string|max:255',
                'contact' => 'nullable|string|max:255',
                'stage' => ['required', Rule::in(Deal::STAGES)],
                'currency' => ['nullable', Rule::in(Fx::CODES)],
                'amount' => 'nullable|numeric|min:0',
                'date' => 'required|date_format:Y-m-d',
                'note' => 'nullable|string|max:5000',
            ]],
            'accounts' => [Account::class, [
                'name' => 'required|string|max:60',
                'kind' => ['required', Rule::in(Account::KINDS)],
                'currency' => ['required', Rule::in(Fx::CODES)],
                'credit_limit' => 'nullable|numeric|min:0',
                'opening_uah' => 'nullable|numeric',
                'opening_usd' => 'nullable|numeric',
                'opening_eur' => 'nullable|numeric',
                'position' => 'nullable|integer',
            ]],
            'transfers' => [Transfer::class, [
                'from_account_id' => 'nullable|integer|exists:accounts,id|required_without:to_account_id',
                'to_account_id' => 'nullable|integer|exists:accounts,id',
                'amount' => 'required|numeric|gt:0',
                'currency' => ['required', Rule::in(Fx::CODES)],
                'to_amount' => 'nullable|numeric|gt:0',
                'to_currency' => ['nullable', Rule::in(Fx::CODES)],
                'date' => 'required|date_format:Y-m-d',
                'note' => 'nullable|string|max:255',
            ]],
            'categories' => [Category::class, [
                'scope' => ['required', Rule::in(Category::SCOPES)],
                'name' => 'required|string|max:60',
                'position' => 'nullable|integer',
            ]],
            'counterparties' => [Counterparty::class, [
                'name' => 'required|string|max:255',
                'type' => ['required', Rule::in(Counterparty::TYPES)],
                'phone' => 'nullable|string|max:60',
                'contact' => 'nullable|string|max:255',
                'note' => 'nullable|string|max:5000',
            ]],
            'sources' => [Source::class, [
                'name' => 'required|string|max:60',
                'channel' => ['required', Rule::in(Source::CHANNELS)],
                'position' => 'nullable|integer',
            ]],
            'projects' => [Project::class, [
                'name' => 'required|string|max:255',
                'color' => 'nullable|string|max:20',
                'emoji' => 'nullable|string|max:16',
                'description' => 'nullable|string|max:5000',
                'status' => ['required', Rule::in(['active', 'paused', 'done'])],
                'due_date' => $date,
                'lead_id' => 'nullable|integer|exists:leads,id',
            ]],
            'routines' => [Routine::class, [
                'title' => 'required|string|max:255',
                'weekdays' => ['required', 'regex:/^[1-7](,[1-7]){0,6}$/'],
                'time' => ['nullable', 'regex:/^\d{2}:\d{2}$/'],
                'duration' => 'nullable|integer|min:5|max:1440',
                'remind_minutes' => 'nullable|integer|min:0|max:10080',
                'priority' => ['required', Rule::in(['low', 'mid', 'high'])],
                'project_id' => 'nullable|integer|exists:projects,id',
                'note' => 'nullable|string|max:5000',
                'start_date' => 'required|date_format:Y-m-d',
                'end_date' => 'nullable|date_format:Y-m-d|after_or_equal:start_date',
            ]],
            'tasks' => [Task::class, [
                'project_id' => 'nullable|integer|exists:projects,id',
                'title' => 'required|string|max:255',
                'note' => 'nullable|string|max:5000',
                'date' => $date,
                'time' => ['nullable', 'regex:/^\d{2}:\d{2}$/'],
                'duration' => 'nullable|integer|min:5|max:1440',
                'priority' => ['required', Rule::in(['low', 'mid', 'high'])],
                'done' => 'boolean',
                'remind_minutes' => 'nullable|integer|min:0|max:10080',
                'position' => 'nullable|integer',
                'deal_id' => 'nullable|integer|exists:deals,id',
                'counterparty' => 'nullable|string|max:255',
            ]],
            'settlements' => [Settlement::class, [
                'direction' => ['required', Rule::in(['payable', 'receivable'])],
                'scope' => ['nullable', Rule::in(Transaction::SCOPES)],
                'category' => 'nullable|string|max:60',
                'counterparty' => 'nullable|string|max:255',
                'title' => 'required|string|max:255',
                'currency' => ['nullable', Rule::in(Fx::CODES)],
                'amount' => 'required|numeric|min:0',
                'date' => $date,
                'due_date' => $date,
                'closed' => 'boolean',
                'note' => 'nullable|string|max:5000',
            ]],
            'utilities' => [Utility::class, [
                'service' => 'required|string|max:60',
                'period' => ['required', 'regex:/^\d{4}-\d{2}$/'],
                'meter_prev' => 'nullable|numeric',
                'meter_curr' => 'nullable|numeric',
                'tariff' => 'nullable|numeric|min:0',
                'amount' => 'required|numeric|min:0',
                'due_date' => $date,
                'paid' => 'boolean',
                'paid_date' => $date,
                'note' => 'nullable|string|max:5000',
            ]],
            'transactions' => [Transaction::class, [
                'type' => ['required', Rule::in(['income', 'expense'])],
                'scope' => ['nullable', Rule::in(Transaction::SCOPES)],
                'kind' => ['required', Rule::in(Transaction::KINDS)],
                'category' => 'required|string|max:60',
                'currency' => ['nullable', Rule::in(Fx::CODES)],
                'amount' => 'required|numeric|gt:0',
                'date' => 'required|date_format:Y-m-d',
                'counterparty' => 'nullable|string|max:255',
                'note' => 'nullable|string|max:5000',
                'recurring' => 'boolean',
                'settlement_id' => 'nullable|integer|exists:settlements,id',
                'project_id' => 'nullable|integer|exists:projects,id',
                'deal_id' => 'nullable|integer|exists:deals,id',
                'account_id' => 'nullable|integer|exists:accounts,id',
            ]],
        ];
    }

    private function resolve(string $resource): array
    {
        $map = $this->resources();
        abort_unless(isset($map[$resource]), 404);

        return $map[$resource];
    }

    /** Усі дані одним запитом — застосунок особистий, обсяги невеликі. */
    public function state()
    {
        return [
            'settings' => ['currency' => Setting::get('currency', 'USD'), 'entry_currency' => Setting::get('entry_currency', 'UAH')],
            'fx' => Fx::today(),
            'categories' => Category::orderBy('scope')->orderBy('position')->orderBy('id')->get(),
            'counterparties' => Counterparty::orderBy('name')->get(),
            'sources' => Source::orderBy('position')->orderBy('id')->get(),
            'leads' => Lead::orderByDesc('date')->orderByDesc('id')->get(),
            'deals' => Deal::orderByDesc('date')->orderByDesc('id')->get(),
            'projects' => Project::orderBy('status')->orderByDesc('id')->get(),
            'routines' => Routine::orderBy('time')->orderBy('id')->get(),
            'tasks' => Task::orderBy('position')->orderBy('id')->get(),
            'settlements' => Settlement::orderByDesc('id')->get(),
            'utilities' => Utility::orderByDesc('period')->orderBy('service')->get(),
            'transactions' => Transaction::orderByDesc('date')->orderByDesc('id')->get(),
            'accounts' => Account::orderBy('position')->orderBy('id')->get(),
            'transfers' => Transfer::orderByDesc('date')->orderByDesc('id')->get(),
        ];
    }

    public function settings(Request $request)
    {
        $data = $request->validate([
            'currency' => ['sometimes', Rule::in(Fx::CODES)],
            'entry_currency' => ['sometimes', Rule::in(Fx::CODES)],
        ]);
        foreach ($data as $k => $v) {
            Setting::put($k, $v);
        }

        return ['currency' => Setting::get('currency', 'USD'), 'entry_currency' => Setting::get('entry_currency', 'UAH')];
    }

    public function store(Request $request, string $resource)
    {
        [$class, $rules] = $this->resolve($resource);
        $item = $class::create($request->validate($rules));

        return response()->json($item->fresh(), 201);
    }

    public function update(Request $request, string $resource, int $id)
    {
        [$class, $rules] = $this->resolve($resource);
        $partial = array_map(fn ($r) => array_merge(['sometimes'], is_array($r) ? $r : explode('|', $r)), $rules);
        $item = $class::findOrFail($id);
        $item->update($request->validate($partial));

        return $item->fresh();
    }

    public function destroy(string $resource, int $id)
    {
        [$class] = $this->resolve($resource);
        $class::findOrFail($id)->delete();

        return ['ok' => true];
    }

    /** Швидке створення списку завдань: кожен рядок — окреме завдання. */
    public function bulkTasks(Request $request)
    {
        $data = $request->validate([
            'lines' => 'required|array|min:1|max:200',
            'lines.*' => 'string|max:255',
            'project_id' => 'nullable|integer|exists:projects,id',
            'date' => 'nullable|date_format:Y-m-d',
        ]);
        $pos = (int) Task::max('position');
        $created = [];
        foreach ($data['lines'] as $line) {
            $title = trim(preg_replace('/^[-*•\d.)\s\[\]]+/u', '', $line));
            if ($title === '') {
                continue;
            }
            $created[] = Task::create([
                'title' => $title,
                'project_id' => $data['project_id'] ?? null,
                'date' => $data['date'] ?? null,
                'priority' => 'low',
                'position' => ++$pos,
            ])->fresh();
        }

        return response()->json($created, 201);
    }

    public function export()
    {
        return response()->json($this->state() + ['exported_at' => now()->toIso8601String()])
            ->header('Content-Disposition', 'attachment; filename="minicrm-'.now()->format('Y-m-d').'.json"');
    }
}
