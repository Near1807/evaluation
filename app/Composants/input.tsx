import { H2 } from "./police";

type InputProps = {
  className?: string;
  type: string;
  name: string;
  placeholder: string;
  children: React.ReactNode;
};
export function Input(props: InputProps) {
  return (
    <div>
      <H2 className="mx-2">{props.children}</H2>
      <input
        type={props.type}
        className={`border  rounded-sm ${props.className}`}
        name={props.name}
        placeholder={props.placeholder}
      />
    </div>
  );
}
