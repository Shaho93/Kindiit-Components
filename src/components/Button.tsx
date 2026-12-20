import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "dark";
export type ButtonSize = "md" | "sm";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  /** Icon vor dem Text */
  icon?: ReactNode;
  children?: ReactNode;
};

type AsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = AsButton | AsLink;

/**
 * Button im KindiIT-Stil. Mit `href` wird ein Link gerendert, sonst ein <button>.
 * primary = Orange (Hauptaktion), secondary = Umriss Grün, ghost = auf dunklem Grund, dark = Schwarz.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", fullWidth, icon, children, className, ...rest } = props;
  const classes = cx(
    "kd-btn",
    `kd-btn--${variant}`,
    size === "sm" && "kd-btn--sm",
    fullWidth && "kd-btn--full",
    className,
  );
  const content = (
    <>
      {icon}
      {children}
    </>
  );

  if (typeof rest.href === "string") {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }
  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? "button"} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
