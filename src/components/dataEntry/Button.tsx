import { LoaderSmall } from '../Loader';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  className?: React.HTMLAttributes<HTMLButtonElement>['className'];
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  isLoading?: boolean;
}

const Button = ({
  children,
  className,
  onClick = undefined,
  isLoading,
  ...rest
}: ButtonProps) => {
  return (
    <button
      {...rest}
      onClick={onClick}
      className={`flex items-center justify-center whitespace-nowrap border border-lava px-6 py-1 font-goodHeadlineMedium text-enrollButton uppercase text-lava no-underline transition-colors hover:bg-lava hover:text-white ${className}`}
    >
      {isLoading ? (
        <span>
          <LoaderSmall />
        </span>
      ) : (
        <span>{children}</span>
      )}
    </button>
  );
};

export default Button;
