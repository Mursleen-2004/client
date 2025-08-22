"use client";
import { useState, ChangeEvent, FormEvent, useRef } from "react";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Toast } from "primereact/toast";

interface FormData {
  name: string;
  email: string;
  password: string;
}

export default function RegisterForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      toast.current?.show({
        severity: "warn",
        summary: "Validation",
        detail: "Something is missing",
        life: 3000,
      });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:7000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        toast.current?.show({
          severity: "success",
          summary: "Success",
          detail: data.message || "Registered successfully",
          life: 3000,
        });
        setFormData({ name: "", email: "", password: "" });
      } else {
        toast.current?.show({
          severity: "error",
          summary: "Error",
          detail: data.message || "Something went wrong",
          life: 3000,
        });
      }
    } catch (err) {
      console.error(err);
      toast.current?.show({
        severity: "error",
        summary: "Error",
        detail: "Server error, please try again later",
        life: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto ">
      <Toast ref={toast} />
      <Card title="Register" className="shadow-2 mt-10">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="name" className="block mb-1 font-medium">
              Name
            </label>
            <InputText
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full"
            />
          </div>

          <div>
            <label htmlFor="email" className="block mb-1 font-medium">
              Email
            </label>
            <InputText
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full"
            />
          </div>

          <div>
            <label htmlFor="password" className="block mb-1 font-medium">
              Password
            </label>
            <Password
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              toggleMask
              feedback={false}
              className="w-full"
              
            />
          </div>

          <Button
            type="submit"
            label={loading ? "Submitting..." : "Register"}
            disabled={loading}
          />
        </form>
      </Card>
    </div>
  );
}
