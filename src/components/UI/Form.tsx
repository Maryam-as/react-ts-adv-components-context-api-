import {
  forwardRef,
  useImperativeHandle,
  useRef,
  type ComponentPropsWithoutRef,
  type SubmitEvent,
} from "react";

// FormHandle object type should describe the object that will be returned by useImperativeHandle
export type FormHandle = {
  clear: () => void;
};

type FormProps = ComponentPropsWithoutRef<"form"> & {
  onSave: (value: unknown) => void;
};

const Form = forwardRef<FormHandle, FormProps>(function Form(
  { onSave, children, ...otherProps },
  ref,
) {
  const formRef = useRef<HTMLFormElement>(null);

  // Expose component's APIs
  useImperativeHandle(ref, () => {
    return {
      clear() {
        console.log("CLEARING");
        formRef.current?.reset();
      },
    };
  });

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const fd = new FormData(event.currentTarget);
    const data = Object.fromEntries(fd);
    onSave(data);
  }

  return (
    <form onSubmit={handleSubmit} {...otherProps} ref={formRef}>
      {children}
    </form>
  );
});

export default Form;
