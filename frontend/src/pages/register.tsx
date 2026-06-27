import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import type { FormikHelpers } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";

import axiosInstance from "../api/axiosInstance";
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

interface RegisterFormValues {
  username: string;
  email: string;
  password: string;
  role: string;
}

const Register = () => {
  const navigate = useNavigate();

  const initialValues: RegisterFormValues = {
    username: "",
    email: "",
    password: "",
    role: "User",
  };

  const validationSchema = Yup.object({
    username: Yup.string()
      .min(3, "Username must be at least 3 characters")
      .required("Username is required"),

    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),

    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),

    role: Yup.string()
      .oneOf(["User", "Admin"], "Invalid role")
      .required("Role is required"),
  });

  const getErrorMessage = (error: unknown) => {
    if (axios.isAxiosError(error)) {
      return error.response?.data?.message || "Registration failed";
    }

    return "Registration failed";
  };

  const handleSubmit = async (
    values: RegisterFormValues,
    helpers: FormikHelpers<RegisterFormValues>
  ) => {
    try {
      await axiosInstance.post("/auth/register", values);

      await showSuccess("Account created successfully");
      navigate("/login");
    } catch (error) {
      showError(getErrorMessage(error));
    } finally {
      helpers.setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,_#dbeafe,_transparent_35%),linear-gradient(to_bottom_right,_#ffffff,_#f8fafc)]">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-6 py-10 lg:grid-cols-2">
        <section className="hidden lg:block">
          <div className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            Task Management System
          </div>

          <h1 className="mt-6 max-w-xl text-5xl font-bold tracking-tight text-slate-950">
            Create your account and start managing tasks beautifully.
          </h1>

          <p className="mt-5 max-w-lg text-lg text-slate-600">
            Register as a user or admin. Admins can view all tasks, while users
            can manage assigned or created tasks.
          </p>
        </section>

        <Card className="border-0 shadow-2xl shadow-blue-100">
          <CardHeader>
            <CardTitle className="text-3xl">Create account</CardTitle>
            <CardDescription>
              Fill the form below to register a new user.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, values, setFieldValue }) => (
                <Form className="space-y-5">
                  <div className="space-y-2">
                    <Label>Username</Label>
                    <Field
                      name="username"
                      placeholder="akith"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                    <ErrorMessage
                      name="username"
                      component="p"
                      className="text-sm text-red-600"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Field
                      name="email"
                      type="email"
                      placeholder="akith@gmail.com"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                    <ErrorMessage
                      name="email"
                      component="p"
                      className="text-sm text-red-600"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Password</Label>
                    <Field
                      name="password"
                      type="password"
                      placeholder="Minimum 6 characters"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                    <ErrorMessage
                      name="password"
                      component="p"
                      className="text-sm text-red-600"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Role</Label>
                    <Select
                      value={values.role}
                      onValueChange={(value) => setFieldValue("role", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="User">User</SelectItem>
                        <SelectItem value="Admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                    <ErrorMessage
                      name="role"
                      component="p"
                      className="text-sm text-red-600"
                    />
                  </div>

                  <Button className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Creating account..." : "Register"}
                  </Button>

                  <p className="text-center text-sm text-slate-600">
                    Already have an account?{" "}
                    <Link
                      className="font-semibold text-blue-700 hover:underline"
                      to="/login"
                    >
                      Login
                    </Link>
                  </p>
                </Form>
              )}
            </Formik>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default Register;