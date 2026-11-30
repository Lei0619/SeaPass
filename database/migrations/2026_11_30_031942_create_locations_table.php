<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('locations', function (Blueprint $table) {
            $table->id();
            $table->enum('starting_area', ['North', 'Central', 'South'])->nullable();
            $table->enum('starting_location', [
                'north_kasile',
                'north_bombong',
                'north_kinagatan',
                'north_kinaboogan',
                'north_bangad',
                'north_buhangin',

                'central_janosa',
                'central_kaytome',
                'central_gulod',
                'central_sapang',

                'south_malakaban',
                'south_pinagdilawan',
                'south_ginoong_sanay',
                'south_binitagan',
                'south_tabon',
                'south_habagatan',
                'south_rayap',
            ]);

            $table->enum('destination_area', ['North', 'Central', 'South'])->nullable();

            $table->enum('destination_location', [
                'north_kasile',
                'north_bombong',
                'north_kinagatan',
                'north_kinaboogan',
                'north_bangad',
                'north_buhangin',

                'central_janosa',
                'central_kaytome',
                'central_gulod',
                'central_sapang',

                'south_malakaban',
                'south_pinagdilawan',
                'south_ginoong_sanay',
                'south_binitagan',
                'south_tabon',
                'south_habagatan',
                'south_rayap',
            ]);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('locations');
    }
};
