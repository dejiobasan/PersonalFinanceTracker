import { useField } from "formik";
import { Input, type InputProps } from "./Input";

interface FormikInputProps extends InputProps {
  name: string;
}

/** An Input bound to a Formik field; errors show once the field is touched. */
export const FormikInput = ({ name, ...props }: FormikInputProps) => {
  const [field, meta, helpers] = useField<string>(name);

  return (
    <Input
      testID={name}
      value={field.value}
      onChangeText={(text) => void helpers.setValue(text)}
      onBlur={() => void helpers.setTouched(true)}
      error={meta.touched ? meta.error : undefined}
      {...props}
    />
  );
};
