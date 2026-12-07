
import type { ReactNode } from "react";

const googleLogo = "/google.jfif";
const appleLogo = "/Apple2.jfif";
type SocialButtonProps = {
  provider: "google" | "apple";
  children: ReactNode;
};

function SocialButton({ provider, children }: SocialButtonProps) {
  const logo = provider === "google" ? googleLogo : appleLogo;

  return (
    <button type="button" className="social-button">
      <img src={logo} alt="" />
      <span>{children}</span>
    </button>
  );
}

export default SocialButton;
