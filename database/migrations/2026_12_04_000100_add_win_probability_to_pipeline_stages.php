<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/** Per-stage win probability (0-100) used for the weighted pipeline forecast. Additive; backfilled for existing workspaces. */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('pipeline_stages', function (Blueprint $table) {
            $table->unsignedTinyInteger('win_probability')->default(0)->after('outcome');
        });

        DB::table('pipeline_stages')->where('outcome', 'won')->update(['win_probability' => 100]);
        foreach (['new' => 10, 'contacted' => 25, 'qualified' => 50, 'proposal_sent' => 70, 'negotiation' => 85] as $key => $p) {
            DB::table('pipeline_stages')->where('outcome', 'open')->where('key', $key)->update(['win_probability' => $p]);
        }
        // Custom open stages we cannot guess: a neutral 20%, editable in Pipeline stages.
        DB::table('pipeline_stages')->where('outcome', 'open')->where('win_probability', 0)->update(['win_probability' => 20]);
    }

    public function down(): void
    {
        Schema::table('pipeline_stages', function (Blueprint $table) {
            $table->dropColumn('win_probability');
        });
    }
};
