export interface NavLinkProps {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
  layoutId?: string;
}

export interface HireMeButtonProps {
  onClick?: () => void;
  full?: boolean;
  label?: string;
}
