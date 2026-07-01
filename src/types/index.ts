import type { ReactNode } from "react";

export type ComponentProps = {
  children?: ReactNode;
  className?: string;
};

export type AsProp<T extends React.ElementType = "div"> = {
  as?: T;
};

export type PolymorphicProps<
  T extends React.ElementType,
  P = Record<string, never>,
> = AsProp<T> & P & Omit<React.ComponentPropsWithoutRef<T>, keyof (AsProp<T> & P)>;

export type StrictProps<T, P> = P & Omit<T, keyof P>;
