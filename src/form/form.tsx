import { createFormHook } from "@tanstack/react-form";
import { lazy } from "react";
import { fieldContext, formContext } from "./form-context";

const FormSaveBar = lazy(() => import("./components/form-save-bar.tsx"))

const FormSelect = lazy(() => import("./components/form-select.tsx"))

export const { useAppForm, withForm, withFieldGroup } = createFormHook({
  fieldComponents: {
    Select: FormSelect,
  },
  formComponents: {
    SaveBar: FormSaveBar,
  },
  fieldContext,
  formContext,
})
