"use client";

import { useEffect, useState } from "react";

const AuditForm = () => {

  // write state here
  const [formData, setFormData] = useState({
    tool: "",
    plan: "",
    monthlySpend: "",
    seats: "",
  });

  // write useEffect here
  useEffect(() => {
    localStorage.setItem(
      "audit-form",
      JSON.stringify(formData)
    );
  }, [formData]);

  return (
    <div>
      Form Here
    </div>
  );
};

export default AuditForm;