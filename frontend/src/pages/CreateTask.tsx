import { useEffect, useState } from "react";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import type { FormikHelpers } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";

import axiosInstance from "../api/axiosInstance";
import type { User } from "../types";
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

const CreateTask = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState<User[]>([]);

  const initialValues: TaskFormValues = {
    title: "",
    description: "",
    Priority: "Low",
    status: "Open",
    DueDate: "",
    assignedTo: users[0]?._id || "",
  };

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
        "Invalid status",
      )
      .required("Status is required"),

    DueDate: Yup.string()
      .required("Due date is required")
      .test("due-date-not-past", "Due date cannot be in the past", (value) => {
        if (!value) return false;

        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        return selectedDate >= today;
      }),

    assignedTo: Yup.string().required("Assigned user is required"),
  });

  const getErrorMessage = (error: unknown) => {
    if (axios.isAxiosError(error)) {
      return error.response?.data?.message || "Task creation failed";
    }

    return "Task creation failed";
  };

  const fetchUsers = async () => {
    try {
      const response = await axiosInstance.get<User[]>("/auth/");
      setUsers(response.data);
      console.log("Fetched users:", response.data);
    } catch {
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (
    values: TaskFormValues,
    helpers: FormikHelpers<TaskFormValues>,
  ) => {
    try {
      await axiosInstance.post("/tasks/",values );
      await showSuccess("Task created successfully");
      navigate("/");
    } catch (error) {
      showError(getErrorMessage(error));
    } finally {
      helpers.setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6">
          <Button asChild variant="ghost">
            <Link to="/">← Back to Dashboard</Link>
          </Button>
        </div>

        <Card className="overflow-hidden border-0 shadow-xl">
          <CardHeader className="border-b bg-gradient-to-r from-violet-50 to-indigo-50">
            <CardTitle className="text-3xl">Create New Task</CardTitle>
            <CardDescription>
              Add title, description, priority, status, assignee, and due date.
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6">
            <Formik
              enableReinitialize
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, values, setFieldValue }) => (
                <Form className="grid gap-5">
                  <div className="space-y-2">
                    <Label>Task Title</Label>
                    <Field
                      name="title"
                      placeholder="Example: Design login page"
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
                      placeholder="Describe the task..."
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
                        min={new Date().toISOString().split("T")[0]}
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
                      {isSubmitting ? "Creating..." : "Create Task"}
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

export default CreateTask;
