import { useRouter } from "expo-router";
import { Formik } from "formik";
import { ArrowRight, Mail } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";
import { AuthScreen, Button, FormError, FormikInput } from "@/components";
import { useForgotPasswordMutation } from "@/services";
import { setUserVerification, useAppDispatch } from "@/store";
import { getErrorMessage } from "@/utils";
import {
  type ForgotPasswordFormValues,
  forgotPasswordValidationSchema,
} from "@/validations";

const initialValues: ForgotPasswordFormValues = { email: "" };

export const ForgotPassword = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [forgotPassword] = useForgotPasswordMutation();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: ForgotPasswordFormValues) => {
    setError(null);
    const email = values.email.trim();
    try {
      await forgotPassword({ email }).unwrap();
      dispatch(setUserVerification({ email, type: "forgot_password" }));
      router.push("/verify-otp");
    } catch (err) {
      setError(
        getErrorMessage(err, "Failed to send reset code. Please try again."),
      );
    }
  };

  return (
    <AuthScreen
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you a 6-digit reset code."
      backTo="/login"
    >
      <Formik
        initialValues={initialValues}
        validationSchema={forgotPasswordValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ submitForm, isSubmitting }) => (
          <View className="gap-5">
            <FormikInput
              name="email"
              label="Email address"
              placeholder="you@example.com"
              leftIcon={Mail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
              onSubmitEditing={submitForm}
              returnKeyType="send"
            />
            <FormError message={error} />
            <Button
              onPress={submitForm}
              isLoading={isSubmitting}
              loadingText="Sending code..."
              rightIcon={ArrowRight}
              testID="submit"
            >
              Send Reset Code
            </Button>
          </View>
        )}
      </Formik>
    </AuthScreen>
  );
};
