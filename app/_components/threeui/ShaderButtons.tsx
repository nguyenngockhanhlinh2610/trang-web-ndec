"use client";

import { lazy, Suspense } from "react";
import type {
  NeuformIsolatedEffectProps,
  SelectedButtonStudyVariant,
} from "./SelectedButtonStudies";

export type ShaderButtonVariant = SelectedButtonStudyVariant;

export type ShaderButtonsProps = NeuformIsolatedEffectProps & {
  variant?: ShaderButtonVariant;
  onToggle?: (checked: boolean) => void;
};

const SelectedButtonStudies = lazy(() =>
  import("./SelectedButtonStudies").then((module) => ({
    default: module.SelectedButtonStudies,
  })),
);

export function ShaderButtons({
  variant = "light-switch",
  ...props
}: ShaderButtonsProps) {
  return (
    <Suspense fallback={null}>
      <SelectedButtonStudies variant={variant} {...props} />
    </Suspense>
  );
}
