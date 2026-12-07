
import type { ReactNode } from "react";

const googleLogo = "/google.jfif";
const appleLogo = "/Apple2.jfif";

type SocialButtonProps = {
  provider: "google" | "apple";
  children: ReactNode;
  onClick?: () => void;
};

function SocialButton({
  provider,
  children,
  onClick,
}: SocialButtonProps) {
  const logo = provider === "google" ? googleLogo : appleLogo;

  return (
    <button
      type="button"
      className="social-button"
      onClick={onClick}
    >
      <img src={logo} alt="" />
      <span>{children}</span>
    </button>
  );
}

export default SocialButton;
