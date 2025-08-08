import React from "react";

export default function ErrorPage() {
  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>An unexpected error occurred</h1>
      <p>Please try again later or contact support.</p>
      <a href="/">Go back to Home</a>
    </div>
  );
}