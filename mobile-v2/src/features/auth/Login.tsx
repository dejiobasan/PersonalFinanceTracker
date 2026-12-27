import { useRouter } from "expo-router";
import { Formik } from "formik";
import { ArrowRight, Lock, Mail } from "lucide-react-native";
import { useState } from "react";
import { Text, View } from "react-native";
import {
  AuthScreen,
  Button,
  FormError,
  FormikInput,
  TextLink,
} from "@/components";
import { useSignIn } from "@/hooks";
import { useLoginUserMutation } from "@/services";
import { setUserVerification, useAppDispatch } from "@/store";
import { getErrorMessage } from "@/utils";
import { type LoginFormValues, loginValidationSchema } from "@/validations";

const initialValues: LoginFormValues = { email: "", password: "" };

export const Login = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const signIn = useSignIn();
  const [loginUser] = useLoginUserMutation();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: LoginFormValues) => {
    setError(null);
    const email = values.email.trim();
    try {
      const { data } = await loginUser({
        email,
        password: values.password,
      }).unwrap();
      // The root layout swaps to the app once the session is stored
      await signIn(data);
    } catch (err) {
      const message = getErrorMessage(
        err,
        "Invalid email or password. Please try again.",
      );
      setError(message);
      // The API has just emailed a new code, so take the user to enter it
      if (/not verified.*has been sent/i.test(message)) {
        dispatch(setUserVerification({ email, type: "email_verification" }));
        router.push("/verify-otp");
      }
    }
  };

  return (
    <AuthScreen
      title="Sign in to your account"
      subtitle="Enter your credentials to access your dashboard."
    >
      <Formik
        initialValues={initialValues}
        validationSchema={loginValidationSchema}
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
            />
            <FormikInput
              name="password"
              label="Password"
              placeholder="Your password"
              leftIcon={Lock}
              isPassword
              autoComplete="current-password"
              onSubmitEditing={submitForm}
              returnKeyType="go"
            />
            <TextLink href="/forgot-password" className="self-end py-1 text-sm">
              Forgot password?
            </TextLink>
            <FormError message={error} />
            <Button
              onPress={submitForm}
              isLoading={isSubmitting}
              loadingText="Signing in..."
              rightIcon={ArrowRight}
              testID="submit"
            >
              Sign In
            </Button>
          </View>
        )}
      </Formik>
      <Text className="text-center text-base text-slate-500">
        Don&apos;t have an account?{" "}
        <TextLink href="/sign-up">Sign up for free</TextLink>
      </Text>
    </AuthScreen>
  );
};
