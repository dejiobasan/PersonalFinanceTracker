import { useRouter } from "expo-router";
import { Formik } from "formik";
import { Mail, Phone, User } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";
import Toast from "react-native-toast-message";
import {
  AvatarPicker,
  Button,
  FormError,
  FormikInput,
  Input,
  Screen,
} from "@/components";
import { useUpdateProfileMutation } from "@/services";
import {
  selectAuthUser,
  setAuthUser,
  useAppDispatch,
  useAppSelector,
} from "@/store";
import { getErrorMessage } from "@/utils";
import {
  type UpdateProfileFormValues,
  updateProfileValidationSchema,
} from "@/validations";

export const ProfileSettings = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectAuthUser);
  const [updateProfile] = useUpdateProfileMutation();
  const [error, setError] = useState<string | null>(null);

  // Briefly null while logging out
  if (!user) return null;

  const handleSubmit = async (values: UpdateProfileFormValues) => {
    setError(null);
    const name = values.name.trim();
    const phoneNumber = values.phoneNumber.trim();
    const changes = {
      ...(name !== user.name && { name }),
      ...(phoneNumber !== user.phoneNumber && { phoneNumber }),
      ...(values.userImage && { userImage: values.userImage }),
    };

    try {
      const response = await updateProfile(changes).unwrap();
      dispatch(setAuthUser(response.data));
      Toast.show({ type: "success", text1: response.message });
      router.back();
    } catch (err) {
      setError(
        getErrorMessage(err, "Failed to update profile. Please try again."),
      );
    }
  };

  return (
    <Screen>
      <Formik<UpdateProfileFormValues>
        initialValues={{
          name: user.name,
          phoneNumber: user.phoneNumber,
          userImage: "",
        }}
        validationSchema={updateProfileValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ submitForm, isSubmitting, dirty, values, setFieldValue }) => (
          <View className="gap-5">
            <AvatarPicker
              name={values.name}
              currentUri={user.userImage}
              value={values.userImage ?? ""}
              onChange={(image) => void setFieldValue("userImage", image)}
            />
            <FormikInput
              name="name"
              label="Full name"
              leftIcon={User}
              autoComplete="name"
              autoCapitalize="words"
            />
            <Input
              label="Email address"
              value={user.email}
              editable={false}
              leftIcon={Mail}
              helperText="Your email can't be changed."
            />
            <FormikInput
              name="phoneNumber"
              label="Phone number"
              leftIcon={Phone}
              keyboardType="number-pad"
              autoComplete="tel"
            />
            <FormError message={error} />
            <Button
              onPress={submitForm}
              isLoading={isSubmitting}
              loadingText="Saving..."
              disabled={!dirty}
              testID="submit"
            >
              Save Changes
            </Button>
          </View>
        )}
      </Formik>
    </Screen>
  );
};
