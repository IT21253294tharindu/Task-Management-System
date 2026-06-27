import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import axiosInstance from "../api/axiosInstance";
import type { Task } from "../types";

import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Components/ui/select";
import { showConfirm, showError, showSuccess } from "../utils/alerts";

const Dashboard = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getErrorMessage = (error: unknown) => {
    if (axios.isAxiosError(error)) {
      return error.response?.data?.message || "Failed to load tasks";
    }

    return "Failed to load tasks";
  };

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axiosInstance.get<Task[]>("/tasks");
      setTasks(response.data);
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (taskId: string) => {
    const confirmed = await showConfirm("Are you sure you want to delete this task?");

    if (!confirmed) return;

    try {
      await axiosInstance.delete(`/tasks/${taskId}`);
      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== taskId)
      );
        showSuccess("Task deleted successfully");
    } catch (error) {
      showError(getErrorMessage(error));
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const search = searchText.toLowerCase();

      const matchesSearch =
        task.title.toLowerCase().includes(search) ||
        task.description?.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "all" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "all" || task.Priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, searchText, statusFilter, priorityFilter]);

  const totalTasks = tasks.length;
  const openTasks = tasks.filter((task) => task.status === "Open").length;
  const progressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;
  const testingTasks = tasks.filter((task) => task.status === "Testing").length;
  const blockedTasks = tasks.filter((task) => task.status === "Blocked").length;
  const doneTasks = tasks.filter((task) => task.status === "Done").length;

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-slate-600">Loading tasks...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="border-b bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950 px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Badge className="mb-4 bg-white/10 text-white hover:bg-white/10">
              Task Management System
            </Badge>

            <h1 className="text-4xl font-bold tracking-tight">
              Task Dashboard
            </h1>

            <p className="mt-2 max-w-2xl text-slate-300">
              Create, assign, track, and manage team tasks with workflow status,
              priority, and due dates.
            </p>
          </div>

          <Button
            asChild
            size="lg"
            className="bg-white text-slate-950 hover:bg-slate-100"
          >
            <Link to="/create-task">+ Create Task</Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Total Tasks" value={totalTasks} />
          <StatCard title="Open" value={openTasks} />
          <StatCard title="In Progress" value={progressTasks} />
          <StatCard title="Testing" value={testingTasks} />
          <StatCard title="Blocked" value={blockedTasks} />
          <StatCard title="Done" value={doneTasks} />
        </div>

        <Card className="mt-8 border-0 shadow-sm">
          <CardContent className="grid gap-4 p-4 md:grid-cols-3">
            <Input
              placeholder="Search tasks..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Open">Open</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Testing">Testing</SelectItem>
                <SelectItem value="Blocked">Blocked</SelectItem>
                <SelectItem value="Done">Done</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All Priorities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="High">High</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {error && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredTasks.length === 0 ? (
            <Card className="col-span-full border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <h3 className="text-xl font-semibold text-slate-900">
                  No tasks found
                </h3>
                <p className="mt-2 text-slate-500">
                  Try changing your filters or create a new task.
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard key={task._id} task={task} onDelete={deleteTask} />
            ))
          )}
        </div>
      </section>
    </main>
  );
};

const StatCard = ({ title, value }: { title: string; value: number }) => {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-slate-500">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-3xl font-bold text-slate-950">{value}</p>
      </CardContent>
    </Card>
  );
};

const TaskCard = ({
  task,
  onDelete,
}: {
  task: Task;
  onDelete: (taskId: string) => void;
}) => {
  const assignedUser =
    typeof task.assignedTo === "object"
      ? task.assignedTo.username ||
        task.assignedTo.name ||
        task.assignedTo.email
      : "Not assigned";

  return (
    <Card className="group border-0 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-xl leading-snug text-slate-950">
            {task.title}
          </CardTitle>

          <PriorityBadge priority={task.Priority} />
        </div>
      </CardHeader>

      <CardContent>
        <p className="min-h-16 text-sm leading-6 text-slate-600">
          {task.description || "No description added."}
        </p>

        <div className="mt-5 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Status</span>
            <StatusBadge status={task.status} />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-500">Priority</span>
            <span className="font-medium text-slate-800">{task.Priority}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-500">Due Date</span>
            <span className="font-medium text-slate-800">
              {task.DueDate
                ? new Date(task.DueDate).toLocaleDateString()
                : "N/A"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-500">Assigned To</span>
            <span className="max-w-36 truncate font-medium text-slate-800">
              {assignedUser}
            </span>
          </div>
        </div>

        <div className="mt-6 flex gap-2">
          <Button asChild variant="outline" className="flex-1">
            <Link to={`/tasks/${task._id}`}>View</Link>
          </Button>

          <Button asChild variant="outline" className="flex-1">
            <Link to={`/edit-task/${task._id}`}>Edit</Link>
          </Button>

          <Button variant="destructive" onClick={() => onDelete(task._id)}>
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const PriorityBadge = ({ priority }: { priority: string }) => {
  const className =
    priority === "High"
      ? "bg-red-100 text-red-700 hover:bg-red-100"
      : priority === "Medium"
        ? "bg-amber-100 text-amber-700 hover:bg-amber-100"
        : "bg-emerald-100 text-emerald-700 hover:bg-emerald-100";

  return <Badge className={className}>{priority}</Badge>;
};

const StatusBadge = ({ status }: { status: string }) => {
  const className =
    status === "Done"
      ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
      : status === "Testing"
        ? "bg-blue-100 text-blue-700 hover:bg-blue-100"
        : status === "Blocked"
          ? "bg-red-100 text-red-700 hover:bg-red-100"
          : status === "In Progress"
            ? "bg-violet-100 text-violet-700 hover:bg-violet-100"
            : "bg-slate-100 text-slate-700 hover:bg-slate-100";

  return <Badge className={className}>{status}</Badge>;
};

export default Dashboard;