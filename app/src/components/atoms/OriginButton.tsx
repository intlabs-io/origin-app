import { Button as HeadlessButton } from '@headlessui/react';
import { Loader2, X } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@/lib/utils/cn';

type ButtonStyle =
  | 'primary'
  | 'dark-primary'
  | 'secondary'
  | 'danger'
  | 'success'
  | 'circle'
  | 'small-circle';

export const getStylesForButtonType = (
  buttonStyle: ButtonStyle,
  isDisabled: boolean = false,
  isTransparent: boolean = false,
) => {
  const baseButtonStyles = cn(
    'Button border-2 relative rounded text-sm font-medium transition-colors cursor-pointer', // base styles
    'flex justify-center items-center py-1.5 px-2 ', // flex and spacing
  );

  let customStyles = '';

  if (buttonStyle.includes('circle')) {
    // Here is where you'd define transparent and disabled styles for circle button
    // So far, I don't think those are used anywhere, so we haven't bothered

    const commonCircleStyles = [
      'border-none text-neutral transition-colors',
      'w-8 h-8 p-0 rounded-full aspect-square', // makes a circle
    ];
    const regularCircleStyles = [
      'bg-neutral-200 hover:bg-neutral-300',
      '[&>svg]:h-5 [&>svg]:w-5', // set icon size automatically, if it's an svg and a direct child
    ];

    const smallCircleStyles = [
      'bg-transparent', // visible background goes on the inset :before
      '[&>svg]:h-3.5 [&>svg]:w-3.5', // set icon size automatically, if it's an svg and a direct child
      '[&>svg]:z-10', // make sure icon shows above the :before
      'before:absolute before:inset-1.5 before:rounded-full before:transition-colors', // :before fakes the background, so we can inset it
      'before:bg-neutral-200 before:hover:bg-neutral-300',
    ];

    customStyles = cn(
      ...commonCircleStyles,
      ...(buttonStyle === 'circle' ? regularCircleStyles : smallCircleStyles),
    );
  } else {
    // not a circular button, a regular box shaped button
    if (isDisabled) {
      // common disabled styles with 50% transparency
      customStyles = `cursor-not-allowed pointer-events-none opacity-50 `;
      if (isTransparent) {
        customStyles = `${customStyles} bg-transparent text-${buttonStyle} dark:text-${buttonStyle}-50 border-${buttonStyle}`;
      } else {
        // regular
        customStyles = `${customStyles} bg-${buttonStyle} text-gray-50 border-${buttonStyle}`;
      }
    } else {
      // transparent
      if (isTransparent) {
        customStyles = `bg-transparent text-${buttonStyle} dark:text-${buttonStyle}-50 border-${buttonStyle} hover:text-${buttonStyle}-shade hover:border-${buttonStyle}-shade`;
      } else {
        // regular
        customStyles = `bg-${buttonStyle} text-gray-50 border-${buttonStyle} hover:bg-${buttonStyle}-shade hover:border-${buttonStyle}-shade`;
      }
    }
  }

  return cn(baseButtonStyles, customStyles);
};

type OriginButtonProps = {
  children?: React.ReactNode;
  id?: string;
  type?: 'button' | 'submit' | 'reset';
  buttonStyle?: ButtonStyle;
  className?: string;
  href?: string;
  title?: string;
  onClick?: (
    ev: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => void;
  disabled?: boolean;
  transparent?: boolean;
  isLoading?: boolean;
};

export const OriginButton = ({
  children,
  id,
  type = 'button',
  buttonStyle = 'primary',
  className,
  href,
  title,
  onClick,
  disabled = false,
  transparent = false,
  isLoading = false,
}: OriginButtonProps) => {
  const buttonStylesForType = getStylesForButtonType(
    buttonStyle,
    disabled,
    transparent,
  );

  if (href) {
    return (
      <Link
        id={id}
        type={type} // I have no idea what this does, but it seems to accept it as a prop
        onClick={onClick}
        title={title}
        href={href}
        className={cn(buttonStylesForType, className)}
      >
        {children}
      </Link>
    );
  }

  return (
    <HeadlessButton
      id={id}
      type={type}
      title={title}
      className={cn(buttonStylesForType, className)}
      onClick={onClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>{children}</span>
        </div>
      ) : (
        children
      )}
    </HeadlessButton>
  );
};

export const SmallXButton = (
  props: Omit<OriginButtonProps, 'children' | 'buttonStyle'>,
) => {
  return (
    <OriginButton buttonStyle="small-circle" {...props}>
      <X />
    </OriginButton>
  );
};

/* Tailwind requires utility classes to be used in order to generate the classes dynamically */
/* So sadly we're just generating all the possible classes here for now */
const CssClasses = () => {
  return (
    <div>
      {/* Base button styles - used by all buttons */}
      <button className="Button border-2 relative rounded text-sm font-medium transition-colors cursor-pointer" />
      <button className="flex justify-center items-center py-1.5 px-2" />

      {/* Regular button styles (enabled, not transparent) */}
      <button className="bg-primary text-gray-50 border-primary hover:bg-primary-shade hover:border-primary-shade" />
      <button className="bg-dark-primary text-gray-50 border-dark-primary hover:bg-dark-primary-shade hover:border-dark-primary-shade" />
      <button className="bg-secondary text-gray-50 border-secondary hover:bg-secondary-shade hover:border-secondary-shade" />
      <button className="bg-danger text-gray-50 border-danger hover:bg-danger-shade hover:border-danger-shade" />
      <button className="bg-success text-gray-50 border-success hover:bg-success-shade hover:border-success-shade" />

      {/* Transparent button styles (enabled, transparent) */}
      <button className="bg-transparent text-primary dark:text-primary-50 border-primary hover:text-primary-shade hover:border-primary-shade" />
      <button className="bg-transparent text-dark-primary dark:text-dark-primary-50 border-dark-primary hover:text-dark-primary-shade hover:border-dark-primary-shade" />
      <button className="bg-transparent text-secondary dark:text-secondary-50 border-secondary hover:text-secondary-shade hover:border-secondary-shade" />
      <button className="bg-transparent text-danger dark:text-danger-50 border-danger hover:text-danger-shade hover:border-danger-shade" />
      <button className="bg-transparent text-success dark:text-success-50 border-success hover:text-success-shade hover:border-success-shade" />

      {/* Disabled button styles (disabled, not transparent) */}
      <button className="bg-primary text-gray-50 border-primary" />
      <button className="bg-dark-primary text-gray-50 border-dark-primary" />
      <button className="bg-secondary text-gray-50 border-secondary" />
      <button className="bg-danger text-gray-50 border-danger" />
      <button className="bg-success text-gray-50 border-success" />

      {/* Disabled transparent button styles (disabled, transparent) */}
      <button className="text-primary dark:text-primary-50 border-primary" />
      <button className="text-dark-primary dark:text-dark-primary-50 border-dark-primary" />
      <button className="text-secondary dark:text-secondary-50 border-secondary" />
      <button className="text-danger dark:text-danger-50 border-danger" />
      <button className="text-success dark:text-success-50 border-success" />

      {/* Circle button styles - common styles */}
      <button className="border-none text-neutral transition-colors" />
      <button className="w-8 h-8 p-0 rounded-full aspect-square" />

      {/* Regular circle button styles */}
      <button className="bg-neutral-200 hover:bg-neutral-300" />
      <button className="[&>svg]:h-5 [&>svg]:w-5" />

      {/* Small circle button styles */}
      <button className="bg-transparent" />
      <button className="[&>svg]:h-3.5 [&>svg]:w-3.5" />
      <button className="[&>svg]:z-10" />
      <button className="before:absolute before:inset-1.5 before:rounded-full before:transition-colors" />
      <button className="before:bg-neutral-200 before:hover:bg-neutral-300" />

      {/* All color variants for dynamic class generation */}
      <button className="text-primary" />
      <button className="text-dark-primary" />
      <button className="text-secondary" />
      <button className="text-danger" />
      <button className="text-success" />

      <button className="dark:text-primary-50" />
      <button className="dark:text-dark-primary-50" />
      <button className="dark:text-secondary-50" />
      <button className="dark:text-danger-50" />
      <button className="dark:text-success-50" />

      <button className="bg-primary" />
      <button className="bg-dark-primary" />
      <button className="bg-secondary" />
      <button className="bg-danger" />
      <button className="bg-success" />

      <button className="border-primary" />
      <button className="border-dark-primary" />
      <button className="border-secondary" />
      <button className="border-danger" />
      <button className="border-success" />

      <button className="hover:bg-primary-shade" />
      <button className="hover:bg-dark-primary-shade" />
      <button className="hover:bg-secondary-shade" />
      <button className="hover:bg-danger-shade" />
      <button className="hover:bg-success-shade" />

      <button className="hover:border-primary-shade" />
      <button className="hover:border-dark-primary-shade" />
      <button className="hover:border-secondary-shade" />
      <button className="hover:border-danger-shade" />
      <button className="hover:border-success-shade" />

      <button className="hover:text-primary-shade" />
      <button className="hover:text-dark-primary-shade" />
      <button className="hover:text-secondary-shade" />
      <button className="hover:text-danger-shade" />
      <button className="hover:text-success-shade" />

      {/* Neutral colors for circle buttons */}
      <button className="text-neutral" />
      <button className="bg-neutral-200" />
      <button className="hover:bg-neutral-300" />
      <button className="before:bg-neutral-200" />
      <button className="before:hover:bg-neutral-300" />

      {/* Gray colors for text */}
      <button className="text-gray-50" />
    </div>
  );
};
