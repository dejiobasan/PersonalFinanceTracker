import { Redirect, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, Text } from "react-native";
import Toast from "react-native-toast-message";
import {
  AuthScreen,
  Button,
  FormError,
  OTP_LENGTH,
  OtpInput,
} from "@/components";
import { useResendOtpMutation, useVerifyUserMutation } from "@/services";
import {
  selectUserVerification,
  setUserVerificationOtp,
  useAppDispatch,
  useAppSelector,
} from "@/store";
import { getErrorMessage } from "@/utils";

const RESEND_COOLDOWN_SECONDS = 60;

export const VerifyOtp = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { email, type } = useAppSelector(selectUserVerification);
  const isPasswordReset = type === "forgot_password";

  const [otp, setOtp] = useState("");
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_SECONDS);
  const [error, setError] = useState<string | null>(null);
  const [verifyUser, { isLoading: isVerifying }] = useVerifyUserMutation();
  const [resendOtp, { isLoading: isResending }] = useResendOtpMutation();

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  if (!email) return <Redirect href="/login" />;

  const handleVerify = async () => {
    setError(null);

    // The API checks reset codes together with the new password
    if (isPasswordReset) {
      dispatch(setUserVerificationOtp(otp));
      router.push("/reset-password");
      return;
    }

    try {
      await verifyUser({ email, otp, type: "email_verification" }).unwrap();
      Toast.show({
        type: "success",
        text1: "Email verified. You can now sign in.",
      });
      router.dismissTo("/login");
    } catch (err) {
      setOtp("");
      setError(
        getErrorMessage(
          err,
          "Verification failed. The code may be invalid or expired.",
        ),
      );
    }
  };

  const handleResend = async () => {
    setError(null);
    try {
      const response = await resendOtp({ email, type }).unwrap();
      Toast.show({ type: "success", text1: response.message });
      setCooldown(RESEND_COOLDOWN_SECONDS);
      setOtp("");
    } catch (err) {
      setError(
        getErrorMessage(err, "Failed to resend code. Please try again later."),
      );
    }
  };

  return (
    <AuthScreen
      title={isPasswordReset ? "Enter reset code" : "Verify your email"}
      subtitle={
        <>
          We&apos;ve sent a 6-digit code to{" "}
          <Text className="font-semibold text-slate-900">{email}</Text>.
        </>
      }
      backTo="/login"
    >
      <OtpInput value={otp} onChange={setOtp} disabled={isVerifying} />
      <FormError message={error} />
      <Button
        onPress={handleVerify}
        disabled={otp.length !== OTP_LENGTH}
        isLoading={isVerifying}
        loadingText="Verifying code..."
        testID="submit"
      >
        {isPasswordReset ? "Continue" : "Verify Email"}
      </Button>
      {cooldown > 0 ? (
        <Text className="py-2 text-center text-sm text-slate-500">
          Didn&apos;t get it? Resend in {cooldown}s
        </Text>
      ) : (
        <Pressable
          onPress={handleResend}
          disabled={isResending}
          accessibilityRole="button"
          className="py-2"
        >
          <Text className="text-center text-sm font-semibold text-blue-600">
            {isResending ? "Sending..." : "Resend code"}
          </Text>
        </Pressable>
      )}
    </AuthScreen>
  );
};
