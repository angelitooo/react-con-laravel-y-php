<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Task;

class TaskController extends Controller
{
    // Listar tareas
    public function index()
    {
        return response()->json(Task::all());
    }

    // Crear tarea
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required'
        ]);

        $task = Task::create([
            'title' => $request->title,
            'completed' => false
        ]);

        return response()->json($task, 201);
    }

    // Marcar como completada
    public function complete($id)
    {
        $task = Task::findOrFail($id);
        $task->completed = true;
        $task->save();

        return response()->json($task);
    }

    // Borrar tarea
    public function destroy($id)
    {
        Task::destroy($id);
        return response()->json(['message' => 'Tarea eliminada']);
    }

    //Update tarea
   public function update(Request $request, $id)
{
    $task = Task::findOrFail($id);
    $task->completed = $request->completed;
    $task->save();

    return response()->json($task);
}


}

