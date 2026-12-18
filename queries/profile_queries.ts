"use client";

import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useRouter} from "next/navigation";
import {getProfile, updateProfile} from "@/services/profile_service";

export function useProfile() {
    return useQuery({queryKey: ["profile"], queryFn: () => getProfile()});
}

export function useUpdateProfile() {
    const queryClient = useQueryClient();
    const router = useRouter();

    return useMutation({
        mutationFn: updateProfile,
        onSuccess: async ({error}) => {
            if (error) return;
            await queryClient.invalidateQueries({queryKey: ["profile"]});
            router.refresh(); // تا نام بالای صفحه هم عوض شود
        },
    });
}
