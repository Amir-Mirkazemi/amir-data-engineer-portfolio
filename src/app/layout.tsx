import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amir Mirkazemi | Data Engineer",
  description:
    "Amir Mirkazemi builds production Airflow and Snowflake pipelines and Shotcast, a soccer data platform using Python, dbt, DuckDB, and AWS S3.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
