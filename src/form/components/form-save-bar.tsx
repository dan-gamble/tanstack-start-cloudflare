import { useStore } from "@tanstack/react-form";
import { useEffect } from "react";
import { useFormContext } from "../form-context"

export default function FormSaveBar () {
  const form = useFormContext()
  const isSubmitting = useStore(form.store, s => s.isSubmitting)
  const id = form.formId

  const formIsTrulyDirty = useStore(form.store, (state) => {
    return state.isDirty && !state.isDefaultValue;
  });

  useEffect(() => {
    if (formIsTrulyDirty) {
      shopify.saveBar.show(id);
    } else {
      shopify.saveBar.hide(id);
    }
  }, [formIsTrulyDirty, id]);

  return (
    // @ts-ignore
    <ui-save-bar id={id}>
      <button
        type="submit"
        variant="primary"
        onClick={() => form.handleSubmit()}
        loading={isSubmitting ? "true" : undefined}
      />

      <button
        type="button"
        onClick={() => form.reset(undefined, { keepDefaultValues: true })}
        disabled={!formIsTrulyDirty}
      />
      {/* @ts-ignore */}
    </ui-save-bar>
  )
};
