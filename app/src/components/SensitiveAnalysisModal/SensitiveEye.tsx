import { EyeOffIcon } from 'lucide-react';

type SensitiveEyeProps = {
  value?: string;
  color?: string;
  height?: number;
  width?: number;
};

export const SensitiveEye = ({
  value,
  color,
  height = 18,
  width = 19,
}: SensitiveEyeProps) => {
  return (
    <EyeOffIcon
      className="text-neutral-500"
      style={color ? { color } : {}}
      height={height}
      width={width}
    />
  );
};
