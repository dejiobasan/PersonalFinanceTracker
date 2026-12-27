import { useRouter } from "expo-router";
import { Formik } from "formik";
import { Lock } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";
import Toast from "react-native-toast-message";
import { Button, FormError, FormikInput, Screen } from "@/components";
import { useChangePasswordMutation } from "@/services";
import { getErrorMessage } from "@/utils";
import {
  type ChangePasswordFormValues,
  changePasswordValidationSchema,
} from "@/validations";

const initialValues: ChangePasswordFormValues = {
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export const ChangePassword = () => {
  const router = useRouter();
  const [changePassword] = useChangePasswordMutation();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: ChangePasswordFormValues) => {
    setError(null);
    try {
      const response = await changePassword({
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      }).unwrap();
      Toast.show({ type: "success", text1: response.message });
      router.back();
    } catch (err) {
      setError(
        getErrorMessage(err, "Failed to change password. Please try again."),
      );
    }
  };

  return (
    <Screen>
      <Formik
        initialValues={initialValues}
        validationSchema={changePasswordValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ submitForm, isSubmitting }) => (
          <View className="gap-5">
            <FormikInput
              name="oldPassword"
              label="Current password"
              leftIcon={Lock}
              isPassword
              autoComplete="current-password"
            />
            <FormikInput
              name="newPassword"
              label="New password"
              helperText="At least 8 characters, with a letter and a number."
              leftIcon={Lock}
              isPassword
              autoComplete="new-password"
            />
            <FormikInput
              name="confirmPassword"
              label="Confirm new password"
              leftIcon={Lock}
              isPassword
              autoComplete="new-password"
            />
            <FormError message={error} />
            <Button
              onPress={submitForm}
              isLoading={isSubmitting}
              loadingText="Updating..."
              testID="submit"
            >
              Update Password
            </Button>
          </View>
        )}
      </Formik>
    </Screen>
  );
};
