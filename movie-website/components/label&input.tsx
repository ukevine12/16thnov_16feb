import type { ReactNode } from "react";
import Label from "./Label";

interface FormGroupProps {
  label: string;
  htmlFor: string;
  children: ReactNode;
}

function FormGroup({ label, htmlFor, children }: FormGroupProps) {
  return (
    <div className="form-group">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}

export default FormGroup;