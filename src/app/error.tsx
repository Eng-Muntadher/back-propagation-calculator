"use client";
import Link from "next/link";

const styles = {
  container: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    gap: "12px",
    fontFamily: "inherit",
  },
  code: {
    fontSize: "6rem",
    fontWeight: "700",
    color: "#F5C84A",
    margin: "0",
    lineHeight: "1",
  },
  message: {
    fontSize: "1.1rem",
    color: "#888",
    margin: "0",
  },
  link: {
    marginTop: "8px",
    padding: "10px 24px",
    backgroundColor: "#F5C84A",
    color: "#000",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "0.95rem",
    border: "none",
    cursor: "pointer",
  },
};

export default function NotFound() {
  return (
    <div style={styles.container} className="bg-slate-950">
      <h1 style={styles.code}>404</h1>
      <p style={styles.message}>Page not found</p>
      <Link href="/" style={styles.link}>
        Go back home
      </Link>
    </div>
  );
}
