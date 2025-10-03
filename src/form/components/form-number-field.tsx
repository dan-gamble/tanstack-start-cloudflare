import { useStore } from "@tanstack/react-form";
import { useFieldContext } from "~/form/form-context.tsx";

export type FormNumberFieldProps = {
  onChange?: (
    event: Parameters<NonNullable<JSX.IntrinsicElements["s-number-field"]["onChange"]>>[0],
    field: ReturnType<typeof useFieldContext<number | null>>,
  ) => void;
  onBlur?: (
    event: Parameters<NonNullable<JSX.IntrinsicElements["s-number-field"]["onBlur"]>>[0],
    field: ReturnType<typeof useFieldContext<number | null>>,
  ) => void;
} & Omit<JSX.IntrinsicElements["s-number-field"], "onBlur" | "onChange">

export default function FormNumberField({ onBlur, onChange, ...props }: FormNumberFieldProps) {
  const field = useFieldContext<number | null>();
  const errors = useStore(field.store, s => s.meta.errors);

  return (
    <s-number-field
      error={errors[0]?.message}
      {...props}
      value={field.state.value?.toString()}
      onChange={(event) => {
        if (typeof onChange === "function") {
          return onChange(event, field);
        }

        const value = event.currentTarget.value

        return field.handleChange(value === "" ? null : Number(value));
      }}
      onBlur={(event) => {
        if (typeof onBlur === "function") {
          return onBlur(event, field);
        }

        return field.handleBlur();
      }}
    />
  )
}
