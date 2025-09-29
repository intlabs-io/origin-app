import { Button as HeadlessButton } from '@headlessui/react';
import { Loader2, X } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@/lib/utils/cn';

type ButtonStyle =
  | 'primary'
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
    'Button relative border rounded text-sm transition-colors cursor-pointer', // base styles
    'flex justify-center items-center py-2 px-3 ', // flex and spacing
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
      // common disabled styles
      customStyles = `cursor-not-allowed pointer-events-none border-${buttonStyle}-disabled`;

      if (isTransparent) {
        // disabled and transparent
        customStyles = `${customStyles} bg-transparent text-${buttonStyle}-disabled`;
      } else {
        // disabled and not transparent
        customStyles = `${customStyles} bg-${buttonStyle}-disabled text-${buttonStyle}-contrast`;
      }
    } else {
      // transparent
      if (isTransparent) {
        if (buttonStyle === 'secondary') {
          customStyles = `bg-transparent text-${buttonStyle} border-${buttonStyle} hover:text-${buttonStyle}-shade dark:text-secondary-transparent dark:border-secondary-transparent`;
        } else {
          customStyles = `bg-transparent text-${buttonStyle} border-${buttonStyle} hover:text-${buttonStyle}-shade`;
        }
      } else {
        // regular
        customStyles = `bg-${buttonStyle} text-${buttonStyle}-contrast border-${buttonStyle}-shade hover:bg-${buttonStyle}-shade`;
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

const CssClasses = () => {
  return (
    <div>
      {/* Regular button styles */}
      <button className="bg-primary text-primary-contrast border-primary-shade hover:bg-primary-shade" />
      <button className="bg-secondary text-secondary-contrast border-secondary-shade hover:bg-secondary-shade" />
      <button className="bg-danger text-danger-contrast border-danger-shade hover:bg-danger-shade" />
      <button className="bg-success text-success-contrast border-success-shade hover:bg-success-shade" />

      {/* Transparent button styles */}
      <button className="bg-transparent text-primary border-primary hover:text-primary-shade" />
      <button className="bg-transparent text-secondary border-secondary hover:text-secondary-shade" />
      <button className="bg-transparent text-danger border-danger hover:text-danger-shade" />
      <button className="bg-transparent text-success border-success hover:text-success-shade" />

      {/* Disabled button styles */}
      <button className="bg-primary-disabled text-primary-contrast border-primary-disabled" />
      <button className="bg-secondary-disabled text-secondary-contrast border-secondary-disabled" />
      <button className="bg-danger-disabled text-danger-contrast border-danger-disabled" />
      <button className="bg-success-disabled text-success-contrast border-success-disabled" />

      {/* Disabled transparent button styles */}
      <button className="bg-transparent text-primary-disabled border-primary-disabled" />
      <button className="bg-transparent text-secondary-disabled border-secondary-disabled" />
      <button className="bg-transparent text-danger-disabled border-danger-disabled" />
      <button className="bg-transparent text-success-disabled border-success-disabled" />
    </div>
  );
};
