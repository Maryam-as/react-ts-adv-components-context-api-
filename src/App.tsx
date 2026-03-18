import { useRef } from "react";

import Form, { type FormHandle } from "./components/UI/Form.tsx";
import Input from "./components/UI/Input.tsx";
import Button from "./components/UI/Button.tsx";

function App() {
  const customFormRef = useRef<FormHandle>(null);

  function handleSave(formData: unknown) {
    const extractedFormData = formData as { name: string; age: string };
    console.log(extractedFormData);

    // call the Form's clear API to reset the form
    customFormRef.current?.clear();
  }

  return (
    <main>
      <Form onSave={handleSave} ref={customFormRef}>
        <Input type="text" label="Name" id="name" />
        <Input type="number" label="Age" id="age" />
        <p>
          <Button>Save</Button>
        </p>
      </Form>
    </main>
  );
}

export default App;
