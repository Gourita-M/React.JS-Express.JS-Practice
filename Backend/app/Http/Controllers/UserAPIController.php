<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;

class UserAPIController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Task::all());
    
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {

        $request->validate([
            'title' => 'required|string|max:255',
            'completed' => 'boolean'
        ]);

        $task = Task::create([
            'title' => $request->title,
            'completed' => $request->completed,
        ]);
        
        return response()->json($task, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(UserAPI $userAPI)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, UserAPI $userAPI)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        
        $test = Task::Where('id', $id)->delete();
        return "Haa9";
    }
}
