import type { ReactNode, ElementType, ComponentPropsWithoutRef } from "react";

type ContainerProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
} & ComponentPropsWithoutRef<T>;

export default function Container<C extends ElementType>({
  as,
  children,
  ...props
}: ContainerProps<C>) {
  // const { as: Component } = props;
  const Component = as || "div";

  return <Component {...props}>{children}</Component>;
}
