"use client";

import { useState } from "react";

const eyeIcon = "/eyebrow_9726390.png";

type PasswordInputProps = {
  id: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
};

export default function PasswordInput({
  id,
  placeholder,
  value,
  onChange,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="password-wrap">
      <input
        id={id}
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
      />

      <button
        type="button"
        className="password-toggle"
        onClick={() => setShowPassword(!showPassword)}
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        <img src={eyeIcon} alt="" />
      </button>
    </div>
  );
}