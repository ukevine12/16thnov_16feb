interface LabelProps {
  children: React.ReactNode;
  htmlFor: string;
}

function Label({ children, htmlFor }: LabelProps) {
  return (
    <label className="form-label" htmlFor={htmlFor}>
      {children}
    </label>
  );
}

export default Label;