import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";

import axiosInstance from "../api/axiosInstance";
import type { Task } from "../types";

import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Separator } from "@/Components/ui/separator";

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState<Task | null>(null);
  const [error, setError] = useState("");

  const getErrorMessage = (error: unknown) => {
    if (axios.isAxiosError(error)) {
      return error.response?.data?.message || "Could not load task";
    }

    return "Could not load task";
  };

  const fetchTask = async () => {
    try {
      const response = await axiosInstance.get<Task>(`/tasks/${id}`);
      setTask(response.data);
    } catch (error) {
      setError(getErrorMessage(error));
    }
  };

  const deleteTask = async () => {
    const confirmed = window.confirm("Are you sure you want to delete this task?");

    if (!confirmed) return;

    try {
      await axiosInstance.delete(`/tasks/${id}`);
      navigate("/");
    } catch (error) {
      setError(getErrorMessage(error));
    }
  };

  useEffect(() => {
    fetchTask();
  }, [id]);

  if (error) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        </div>
      </main>
    );
  }

  if (!task) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10">
        <div className="mx-auto max-w-4xl">
          <p className="text-slate-600">Loading task...</p>
        </div>
      </main>
    );
  }

  const assignedUser =
    typeof task.assignedTo === "object"
      ? task.assignedTo.username || task.assignedTo.name || task.assignedTo.email
      : "Not assigned";

  const createdUser =
    typeof task.createdBy === "object"
      ? task.createdBy.username || task.createdBy.name || task.createdBy.email
      : "N/A";

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex justify-between">
          <Button asChild variant="ghost">
            <Link to="/">← Back to Dashboard</Link>
          </Button>

          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link to={`/edit-task/${task._id}`}>Edit</Link>
            </Button>

            <Button variant="destructive" onClick={deleteTask}>
              Delete
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden border-0 shadow-xl">
          <CardHeader className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-8 text-white">
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge className="bg-white/10 text-white hover:bg-white/10">
                {task.status}
              </Badge>
              <Badge className="bg-white/10 text-white hover:bg-white/10">
                {task.Priority} Priority
              </Badge>
            </div>

            <CardTitle className="text-4xl">{task.title}</CardTitle>
          </CardHeader>

          <CardContent className="p-8">
            <section>
              <h2 className="text-lg font-semibold text-slate-950">Description</h2>
              <p className="mt-3 leading-7 text-slate-600">
                {task.description || "No description added."}
              </p>
            </section>

            <Separator className="my-8" />

            <section className="grid gap-5 md:grid-cols-2">
              <InfoBlock label="Status" value={task.status} />
              <InfoBlock label="Priority" value={task.Priority} />
              <InfoBlock
                label="Due Date"
                value={task.DueDate ? new Date(task.DueDate).toLocaleDateString() : "N/A"}
              />
              <InfoBlock label="Assigned To" value={assignedUser} />
              <InfoBlock label="Created By" value={createdUser} />
              <InfoBlock
                label="Created At"
                value={task.createdAt ? new Date(task.createdAt).toLocaleString() : "N/A"}
              />
            </section>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

const InfoBlock = ({ label, value }: { label: string; value: string }) => {
  return (
    <div className="rounded-xl border bg-white p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 font-semibold text-slate-900">{value}</p>
    </div>
  );
};

export default TaskDetails;