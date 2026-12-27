import { Trash2, Users } from "lucide-react-native";
import { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import { Avatar, InfiniteList, SearchInput } from "@/components";
import { COLORS, SEARCH_DEBOUNCE_MS } from "@/constants";
import { Role } from "@/enums";
import { useDebouncedValue, useRefresh } from "@/hooks";
import { useDeleteUserMutation, useGetAllUsersInfiniteQuery } from "@/services";
import { selectAuthUser, useAppSelector } from "@/store";
import type { IApiService } from "@/types";
import { flattenPages, getErrorMessage } from "@/utils";

type UserItem = IApiService["schemas"]["UserListItemDto"];

const getId = (user: UserItem) => user.userId;

export const UserManagement = () => {
  const currentUser = useAppSelector(selectAuthUser);
  const [search, setSearch] = useState("");
  const name = useDebouncedValue(search.trim(), SEARCH_DEBOUNCE_MS);

  const query = useGetAllUsersInfiniteQuery(name ? { name } : {});
  const { refreshing, onRefresh } = useRefresh(query.refetch);
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();

  const handleDelete = async (user: UserItem) => {
    try {
      const response = await deleteUser(user.userId).unwrap();
      Toast.show({ type: "success", text1: response.message });
    } catch (err) {
      Toast.show({
        type: "error",
        text1: getErrorMessage(err, "Failed to delete user. Please try again."),
      });
    }
  };

  const confirmDelete = (user: UserItem) =>
    Alert.alert(
      `Delete ${user.name}?`,
      `This permanently deletes ${user.email} and their ${user.totalTransactions} transaction(s). It can't be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete user",
          style: "destructive",
          onPress: () => void handleDelete(user),
        },
      ],
    );

  return (
    <InfiniteList
      items={query.currentData && flattenPages(query.currentData.pages, getId)}
      getId={getId}
      query={query}
      refreshing={refreshing}
      onRefresh={onRefresh}
      contentInsetAdjustmentBehavior="automatic"
      header={
        <View className="px-5 py-3">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search users by name"
          />
        </View>
      }
      renderItem={({ item }) => {
        const isSelf = item.userId === currentUser?.userId;
        return (
          <View className="flex-row items-center gap-3 bg-white px-5 py-3.5">
            <Avatar name={item.name} uri={item.userImage} />
            <View className="flex-1 gap-0.5">
              <Text
                className="text-base font-semibold text-slate-900"
                numberOfLines={1}
              >
                {item.name}
                {isSelf ? " (you)" : ""}
              </Text>
              <Text className="text-sm text-slate-500" numberOfLines={1}>
                {item.email}
              </Text>
              <Text className="text-sm text-slate-500" numberOfLines={1}>
                {[
                  item.role === Role.ADMIN ? "Admin" : "Member",
                  item.isVerified ? "Verified" : "Unverified",
                  `${item.totalTransactions} transactions`,
                ].join(" · ")}
              </Text>
            </View>
            {!isSelf && (
              <Pressable
                onPress={() => confirmDelete(item)}
                disabled={isDeleting}
                accessibilityRole="button"
                accessibilityLabel={`Delete ${item.name}`}
                className={`h-11 w-11 items-center justify-center rounded-xl active:bg-rose-50 ${isDeleting ? "opacity-50" : ""}`}
              >
                <Trash2 size={20} color={COLORS.rose600} />
              </Pressable>
            )}
          </View>
        );
      }}
      empty={{
        icon: Users,
        title: "No users found",
        description: name
          ? `No one matches "${name}".`
          : "Accounts will appear here once people sign up.",
      }}
    />
  );
};
