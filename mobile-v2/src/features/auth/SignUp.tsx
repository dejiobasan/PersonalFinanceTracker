import { useRouter } from "expo-router";
import { Formik } from "formik";
import { ArrowRight, Lock, Mail, Phone, User } from "lucide-react-native";
import { useState } from "react";
import { Text, View } from "react-native";
import Toast from "react-native-toast-message";
import {
  AuthScreen,
  AvatarPicker,
  Button,
  FormError,
  FormikInput,
  TextLink,
} from "@/components";
import { useRegisterUserMutation } from "@/services";
import { setUserVerification, useAppDispatch } from "@/store";
import { getErrorMessage } from "@/utils";
import {
  type RegisterFormValues,
  registerValidationSchema,
} from "@/validations";

const initialValues: RegisterFormValues = {
  name: "",
  email: "",
  phoneNumber: "",
  password: "",
  confirmPassword: "",
  userImage: "",
};

export const SignUp = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [registerUser] = useRegisterUserMutation();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: RegisterFormValues) => {
    setError(null);
    const email = values.email.trim();
    try {
      const response = await registerUser({
        name: values.name.trim(),
        email,
        phoneNumber: values.phoneNumber.trim(),
        password: values.password,
        userImage: values.userImage || undefined,
      }).unwrap();
      dispatch(setUserVerification({ email, type: "email_verification" }));
      Toast.show({ type: "success", text1: response.message });
      router.replace("/verify-otp");
    } catch (err) {
      setError(
        getErrorMessage(err, "Failed to create account. Please try again."),
      );
    }
  };

  return (
    <AuthScreen
      title="Create your account"
      subtitle="Start tracking your money in a couple of minutes."
      backTo="/login"
    >
      <Formik
        initialValues={initialValues}
        validationSchema={registerValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ submitForm, isSubmitting, values, setFieldValue }) => (
          <View className="gap-5">
            <AvatarPicker
              name={values.name}
              value={values.userImage ?? ""}
              onChange={(image) => void setFieldValue("userImage", image)}
            />
            <FormikInput
              name="name"
              label="Full name"
              placeholder="John Doe"
              leftIcon={User}
              autoComplete="name"
              autoCapitalize="words"
            />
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
              name="phoneNumber"
              label="Phone number"
              placeholder="08012345678"
              leftIcon={Phone}
              keyboardType="number-pad"
              autoComplete="tel"
            />
            <FormikInput
              name="password"
              label="Password"
              helperText="At least 8 characters, with a letter and a number."
              leftIcon={Lock}
              isPassword
              autoComplete="new-password"
            />
            <FormikInput
              name="confirmPassword"
              label="Confirm password"
              leftIcon={Lock}
              isPassword
              autoComplete="new-password"
            />
            <FormError message={error} />
            <Button
              onPress={submitForm}
              isLoading={isSubmitting}
              loadingText="Creating your account..."
              rightIcon={ArrowRight}
              testID="submit"
            >
              Create Account
            </Button>
          </View>
        )}
      </Formik>
      <Text className="text-center text-base text-slate-500">
        Already have an account?{" "}
        <TextLink href="/login" dismissTo>
          Sign in
        </TextLink>
      </Text>
    </AuthScreen>
  );
};
