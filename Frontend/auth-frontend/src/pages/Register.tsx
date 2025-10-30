import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { AxiosError } from "axios";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerFormSchema } from "../schemas/registerFormSchema";

type TFormValues = z.infer<typeof registerFormSchema>;

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");
    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm<TFormValues>({
      resolver: zodResolver(registerFormSchema),
      defaultValues: {
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
      },
      mode: "onChange",
    });

  const onSubmit = async (data: TFormValues) => {
    setError("");
    try {
      const response = await API.post("/auth/register", data);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("fullName", response.data.fullName);
      navigate("/welcome");
    } catch (err) {
      let message = "Registration failed:";
      console.error(err);
      if (err instanceof AxiosError) {
        message = err.response?.data?.message || message;
      }
      setError(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm">
        <Card>
          <CardHeader>
            <CardTitle>Register</CardTitle>
            <CardDescription>
              Enter the below details to register your account
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="email">Full Name</FieldLabel>
                  <Input
                    type="text"
                    placeholder="Full Name"
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm">
                      {errors.fullName.message}
                    </p>
                  )}
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    type="email"
                    placeholder="Email"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm">
                      {errors.email.message}
                    </p>
                  )}
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">Password</FieldLabel>
                  <Input
                    type="password"
                    placeholder="Password"
                    {...register("password")}
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm">
                      {errors.password.message}
                    </p>
                  )}
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">Confirm Password</FieldLabel>
                  <Input
                    type="password"
                    placeholder="Confirm Password"
                    {...register("confirmPassword")}
                  />
                  {errors.confirmPassword && (
                    <p className="text-red-500 text-sm">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </Field>
                <Field>
                  <FieldLabel>
                    {error && <p style={{ color: "red" }}>{"*"+error}</p>}
                  </FieldLabel>
                  <Button type="submit">Register</Button>
                  <FieldDescription className="text-center">
                    <a href="/Login">Go Back</a>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </CardContent>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Register;
