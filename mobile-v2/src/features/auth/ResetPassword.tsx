import { Redirect, useRouter } from "expo-router";
import { Formik } from "formik";
import { Lock } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";
import Toast from "react-native-toast-message";
import { AuthScreen, Button, FormError, FormikInput } from "@/components";
import { useResetPasswordMutation } from "@/services";
import { selectUserVerification, useAppSelector } from "@/store";
import { getErrorMessage } from "@/utils";
import {
  type ResetPasswordFormValues,
  resetPasswordValidationSchema,
} from "@/validations";

export const ResetPassword = () => {
  const router = useRouter();
  const { email, otp } = useAppSelector(selectUserVerification);
  const [resetPassword] = useResetPasswordMutation();
  const [error, setError] = useState<string | null>(null);

  if (!email || !otp) return <Redirect href="/login" />;

  const handleSubmit = async (values: ResetPasswordFormValues) => {
    setError(null);
    try {
      await resetPassword({
        email: values.email,
        otp: values.otp,
        newPassword: values.newPassword,
      }).unwrap();
      Toast.show({
        type: "success",
        text1: "Password reset. Sign in with your new password.",
      });
      router.dismissTo("/login");
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "Failed to reset password. The code may be invalid or expired.",
        ),
      );
    }
  };

  return (
    <AuthScreen
      title="Set a new password"
      subtitle="Choose a password you haven't used here before."
      backTo="/login"
    >
      <Formik<ResetPasswordFormValues>
        initialValues={{ email, otp, newPassword: "", confirmPassword: "" }}
        validationSchema={resetPasswordValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ submitForm, isSubmitting }) => (
          <View className="gap-5">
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
              loadingText="Updating your password..."
              testID="submit"
            >
              Reset Password
            </Button>
          </View>
        )}
      </Formik>
    </AuthScreen>
  );
};
