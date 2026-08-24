"use client";
import { useState} from "react";
import {useRouter} from "next/navigation";
import { API_BASE_URL, apiService } from "../../lib/apiService";
import styles from "./signup.module.css";

const Page = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => {
      return {
        ...prev,
        [e.target.name]: e.target.value,
      };
    });
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      await apiService.post({
        baseUrl: API_BASE_URL,
        endpoint: "/auth/create-user",
        payload: formData,
        headers: {
          Accept: "application/json",
        },
      });
      setMessage("User created successfully!");

      setFormData({
        name: "",
        email: "",
        password: "",
        address: "",
      });
      setLoading(false);
      // localStorage.setItem("userEmail", formData.email);
      router.push("/dashboard");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Failed to create user",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <h1 className={styles.title}>Signup</h1>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
            className={styles.input}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className={styles.input}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className={styles.input}
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            required
            className={styles.input}
          />

          <button type="submit" disabled={loading} className={styles.button}>
            {loading ? "Creating..." : "Create Account"}
          </button>
        </form>

        {message && <p className={styles.message}>{message}</p>}
      </section>
    </main>
  );
};

export default Page;
