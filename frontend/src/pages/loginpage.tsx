import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";

import axiosInstance from "../api/axiosInstance";
import { useAuth } from "../context/authContext";
import type { LoginResponse } from "../types";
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

interface LoginFormValues {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const initialValues: LoginFormValues = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),

    /* password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"), */
  });

  const getErrorMessage = (error: unknown) => {
    if (axios.isAxiosError(error)) {
      return error.response?.data?.message || "Login failed";
    }

    return "Login failed";
  };

  const handleSubmit = async (values: LoginFormValues) => {
    try {
      const response = await axiosInstance.post<LoginResponse>(
        "/auth/login",
        values
      );

      loginUser(response.data.token, response.data.user);

    
      navigate("/");
    } catch (error) {
      showError(getErrorMessage(error));
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#ede9fe,_transparent_35%),linear-gradient(to_bottom_right,_#ffffff,_#f8fafc)]">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-6 py-10 lg:grid-cols-2">
        <section className="hidden lg:block">
          <div className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700">
            Task Management System
          </div>

          <h1 className="mt-6 max-w-xl text-5xl font-bold tracking-tight text-slate-950">
            Manage tasks, assignments, and workflow in one beautiful dashboard.
          </h1>

          <p className="mt-5 max-w-lg text-lg text-slate-600">
            Login to track your own tasks, update progress, filter work, and
            manage team workflow with role-based access.
          </p>
        </section>

        <Card className="border-0 shadow-2xl shadow-violet-100">
          <CardHeader>
            <CardTitle className="text-3xl">Welcome back</CardTitle>
            <CardDescription>
              Enter your email and password to access your tasks.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-5">
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Field
                      name="email"
                      type="email"
                      placeholder="naveen@gmail.com"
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
                      placeholder="Enter password"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                    <ErrorMessage
                      name="password"
                      component="p"
                      className="text-sm text-red-600"
                    />
                  </div>

                  <Button className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Logging in..." : "Login"}
                  </Button>

                  <p className="text-center text-sm text-slate-600">
                    Do not have an account?{" "}
                    <Link
                      className="font-semibold text-violet-700 hover:underline"
                      to="/register"
                    >
                      Register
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

export default Login;