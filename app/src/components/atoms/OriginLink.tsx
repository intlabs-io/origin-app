import { AnchorHTMLAttributes, ReactElement, forwardRef } from 'react';

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  color?:
    | 'neutral'
    | 'primary'
    | 'secondary'
    | 'accent'
    | 'info'
    | 'success'
    | 'warning'
    | 'error';
  hover?: boolean;
};

const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  (
    { children, href, color, hover = true, className, ...props },
    ref,
  ): ReactElement => {
    const baseStyles = 'text-blue-600 underline';
    const hoverStyles = hover ? 'hover:text-blue-800' : '';

    const colorStyles = {
      neutral: 'text-gray-600 hover:text-gray-800',
      primary: 'text-blue-600 hover:text-blue-800',
      secondary: 'text-purple-600 hover:text-purple-800',
      accent: 'text-teal-600 hover:text-teal-800',
      info: 'text-cyan-600 hover:text-cyan-800',
      success: 'text-green-600 hover:text-green-800',
      warning: 'text-yellow-600 hover:text-yellow-800',
      error: 'text-red-600 hover:text-red-800',
    };

    const appliedColorStyles = color ? colorStyles[color] : baseStyles;
    const finalClassName = [appliedColorStyles, hoverStyles, className]
      .filter(Boolean)
      .join(' ');

    return (
      <a
        rel="noopener noreferrer"
        {...props}
        href={href}
        className={finalClassName}
        ref={ref}
      >
        {children}
      </a>
    );
  },
);

Link.displayName = 'Link';

export default Link;
