import { useEffect, useState } from "react";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import type { FormikHelpers } from "formik";
import * as Yup from "yup";
import { Link, useNavigate, useParams } from "react-router-dom";

import axiosInstance from "../api/axiosInstance";
import type { Task, User } from "../types";
import { showError, showSuccess } from "../utils/alerts";

import { Button } from "@/Components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card";
import { Label } from "@/Components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Components/ui/select";

interface TaskFormValues {
  title: string;
  description: string;
  Priority: string;
  status: string;
  DueDate: string;
  assignedTo: string;
}

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [users, setUsers] = useState<User[]>([]);
  const [loadingTask, setLoadingTask] = useState(true);

  const [formValues, setFormValues] = useState<TaskFormValues>({
    title: "",
    description: "",
    Priority: "Low",
    status: "Open",
    DueDate: "",
    assignedTo: "",
  });

  const validationSchema = Yup.object({
    title: Yup.string()
      .min(3, "Title must be at least 3 characters")
      .required("Title is required"),

    description: Yup.string()
      .min(5, "Description must be at least 5 characters")
      .required("Description is required"),

    Priority: Yup.string()
      .oneOf(["Low", "Medium", "High"], "Invalid priority")
      .required("Priority is required"),

    status: Yup.string()
      .oneOf(
        ["Open", "In Progress", "Testing", "Blocked", "Done"],
        "Invalid status"
      )
      .required("Status is required"),

    DueDate: Yup.string().required("Due date is required"),

    assignedTo: Yup.string().required("Assigned user is required"),
  });

  const getErrorMessage = (error: unknown) => {
    if (axios.isAxiosError(error)) {
      return error.response?.data?.message || "Task update failed";
    }

    return "Task update failed";
  };

  const getAssignedUserId = (task: Task) => {
    if (typeof task.assignedTo === "object" && task.assignedTo?._id) {
      return task.assignedTo._id;
    }

    if (typeof task.assignedTo === "string") {
      return task.assignedTo;
    }

    return "";
  };

  const fetchUsers = async () => {
    try {
      const response = await axiosInstance.get<User[]>("/auth/");
      setUsers(response.data);
    } catch {
      setUsers([]);
    }
  };

  const fetchTask = async () => {
    try {
      setLoadingTask(true);

      const response = await axiosInstance.get<Task>(`/tasks/${id}`);
      const task = response.data;

      setFormValues({
        title: task.title || "",
        description: task.description || "",
        Priority: task.Priority || "Low",
        status: task.status || "Open",
        DueDate: task.DueDate ? task.DueDate.substring(0, 10) : "",
        assignedTo: getAssignedUserId(task),
      });
    } catch (error) {
      showError(getErrorMessage(error));
    } finally {
      setLoadingTask(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchTask();
  }, [id]);

  const handleSubmit = async (
    values: TaskFormValues,
    helpers: FormikHelpers<TaskFormValues>
  ) => {
    try {
      await axiosInstance.put(`/tasks/${id}`, values);

      await showSuccess("Task updated successfully");
      navigate("/");
    } catch (error) {
      showError(getErrorMessage(error));
    } finally {
      helpers.setSubmitting(false);
    }
  };

  if (loadingTask) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10">
        <div className="mx-auto max-w-4xl">
          <p className="text-slate-600">Loading task...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6">
          <Button asChild variant="ghost">
            <Link to="/">← Back to Dashboard</Link>
          </Button>
        </div>

        <Card className="overflow-hidden border-0 shadow-xl">
          <CardHeader className="border-b bg-gradient-to-r from-amber-50 to-orange-50">
            <CardTitle className="text-3xl">Edit Task</CardTitle>
            <CardDescription>
              Update task details, assignee, priority, status, and due date.
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6">
            <Formik
              enableReinitialize
              initialValues={formValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, values, setFieldValue }) => (
                <Form className="grid gap-5">
                  <div className="space-y-2">
                    <Label>Task Title</Label>
                    <Field
                      name="title"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                    <ErrorMessage
                      name="title"
                      component="p"
                      className="text-sm text-red-600"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Field
                      as="textarea"
                      name="description"
                      className="min-h-28 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                    <ErrorMessage
                      name="description"
                      component="p"
                      className="text-sm text-red-600"
                    />
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Priority</Label>
                      <Select
                        value={values.Priority}
                        onValueChange={(value) =>
                          setFieldValue("Priority", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Low">Low</SelectItem>
                          <SelectItem value="Medium">Medium</SelectItem>
                          <SelectItem value="High">High</SelectItem>
                        </SelectContent>
                      </Select>
                      <ErrorMessage
                        name="Priority"
                        component="p"
                        className="text-sm text-red-600"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Status</Label>
                      <Select
                        value={values.status}
                        onValueChange={(value) =>
                          setFieldValue("status", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Open">Open</SelectItem>
                          <SelectItem value="In Progress">
                            In Progress
                          </SelectItem>
                          <SelectItem value="Testing">Testing</SelectItem>
                          <SelectItem value="Blocked">Blocked</SelectItem>
                          <SelectItem value="Done">Done</SelectItem>
                        </SelectContent>
                      </Select>
                      <ErrorMessage
                        name="status"
                        component="p"
                        className="text-sm text-red-600"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Due Date</Label>
                      <Field
                        name="DueDate"
                        type="date"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      />
                      <ErrorMessage
                        name="DueDate"
                        component="p"
                        className="text-sm text-red-600"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Assign To</Label>
                      <Select
                        value={values.assignedTo}
                        onValueChange={(value) =>
                          setFieldValue("assignedTo", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select user" />
                        </SelectTrigger>
                        <SelectContent>
                          {users.map((singleUser) => (
                            <SelectItem
                              key={singleUser._id}
                              value={singleUser._id}
                            >
                              {singleUser.username ||
                                singleUser.name ||
                                singleUser.email}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <ErrorMessage
                        name="assignedTo"
                        component="p"
                        className="text-sm text-red-600"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-3">
                    <Button asChild variant="outline">
                      <Link to="/">Cancel</Link>
                    </Button>

                    <Button disabled={isSubmitting}>
                      {isSubmitting ? "Updating..." : "Update Task"}
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default EditTask;