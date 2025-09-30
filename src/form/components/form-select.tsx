import { useStore } from "@tanstack/react-form";
import { useFieldContext } from "../form-context";

type Option = JSX.IntrinsicElements["s-option"] & {
  label: string;
}
type OptionGroup = JSX.IntrinsicElements["s-option-group"] & {
  options: Option[];
}

export type TanstackSelectProps = {
  options: (Option | OptionGroup)[]
  onChange?: (
    event: Parameters<NonNullable<JSX.IntrinsicElements["s-select"]["onChange"]>>[0],
    field: ReturnType<typeof useFieldContext<string | null>>,
  ) => void;
  onBlur?: (
    event: Parameters<NonNullable<JSX.IntrinsicElements["s-select"]["onBlur"]>>[0],
    field: ReturnType<typeof useFieldContext<string | null>>,
  ) => void;
  nullifyBlankSelection?: boolean;
} & Omit<JSX.IntrinsicElements["s-select"], "onBlur" | "onChange">;

export default function FormSelect({
  options,
  onChange,
  onBlur,
  nullifyBlankSelection = false,
  ...props
}: TanstackSelectProps) {
  const field = useFieldContext<string | null>();
  const errors = useStore(field.store, s => s.meta.errors);

  return (
    <s-select
      error={errors[0]?.message}
      {...props}
      value={field.state.value ?? ""}
      onChange={(event) => {
        if (typeof onChange === "function") {
          return onChange(event, field);
        }

        const value = event.currentTarget.value

        return field.handleChange(nullifyBlankSelection && value === "" ? null : value);
      }}
      onBlur={(event) => {
        if (typeof onBlur === "function") {
          return onBlur(event, field);
        }

        return field.handleBlur();
      }}
    >
      {options.map(option => {
        if ("options" in option) {
          return (
            <s-option-group key={option.label} label={option.label}>
              {option.options.map(({ label, value, ...o }) => (
                <s-option key={value} value={value} {...o}>{label}</s-option>
              ))}
            </s-option-group>
          )
        }

        const { value, label, ...rest } = option;

        return (
          <s-option key={value} value={value} {...rest}>{label}</s-option>
        )
      })}
    </s-select>
  );
}
