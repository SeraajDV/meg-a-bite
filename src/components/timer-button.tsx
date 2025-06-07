import { Button } from "./ui/button";

type TimerButtonProps = {
  onClick: () => void;
  children: React.ReactNode;
};

export default function TimerButton({ onClick, children }: TimerButtonProps) {
  return <Button className="text-main" onClick={onClick}>{children}</Button>;
}
