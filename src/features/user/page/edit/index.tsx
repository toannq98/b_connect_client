import BackNav from "@/components/BackNav";
import CameraIcon from "@/components/Icons/Camera";
import Input from "@/components/Input";
import { LevelSinglePicker } from "@/components/LevelSinglePicker";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { levelsMapping } from "@/constants/mappings";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useMeQuery } from "../../tanstack/queries/me.query";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUploadAvatarMutation } from "../../tanstack/mutations/upload-avatar.mutation";
import { useUpdateProfileMutation } from "../../tanstack/mutations/update-profile.mutation";
import { UpdateProfilePayload } from "../../api/user.api";
import { CLOUD_IMAGE_BASE_URL } from "@/constants/core";
import { useAppDispatch } from "@/store/hook";
import { showToast } from "@/store/global-slice";

// --- Validation schema ---
const profileSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  avatar: z.string().url().optional(),
  racket: z.string().optional(),
  shoes: z.string().optional(),
  level: z.number().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export interface UserProfileVM {
  firstName: string;
  lastName: string;
  avatar: string;
  racket: string;
  shoes: string;
  level: number;
}

const EditProfilePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data: profile } = useMeQuery<ProfileFormValues>({
    select: (u) => ({
      firstName: u.first_name ?? "",
      lastName: u.last_name ?? "",
      avatar: u.avatar ?? undefined,
      racket: u.racket_type ?? undefined,
      shoes: u.shoe_type ?? undefined,
      level: u.level ?? undefined,
    }),
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const avatarFileRef = useRef<File | null>(null);

  const uploadAvatarMutation = useUploadAvatarMutation();
  const updateProfileMutation = useUpdateProfileMutation();

  // console.log("profile", profile);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      racket: "",
      shoes: "",
      level: 0,
      avatar: "",
    },
  });

  useEffect(() => {
    if (profile) {
      console.log("profile", profile);

      form.reset(profile);
    }
  }, [profile]);

  // --- Handlers ---
  const handleAvatarClick = () => fileInputRef.current?.click();

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    avatarFileRef.current = file;

    // preview
    const reader = new FileReader();
    reader.onloadend = () => {
      form.setValue("avatar", reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (values: ProfileFormValues) => {
    try {
      let avatarUrl = values.avatar;

      // 1️⃣ Upload avatar nếu có file mới
      if (avatarFileRef.current) {
        const { publicId } = await uploadAvatarMutation.mutateAsync(
          avatarFileRef.current
        );
        avatarUrl = `${CLOUD_IMAGE_BASE_URL}/${publicId}`;
        // 🔥 reset sau khi upload thành công
        avatarFileRef.current = null;
      }

      const payload: UpdateProfilePayload = {
        firstName: values.firstName,
        lastName: values.lastName,
        avatar: values.avatar,
        level: values.level || 0,
        shoeType: values.shoes,
        racketType: values.racket,
      };

      // 2️⃣ Update profile
      await updateProfileMutation.mutateAsync({
        ...payload,
        avatar: avatarUrl,
      });
      dispatch(
        showToast({ description: "Hồ sơ đã được lưu!", status: "success" })
      );
    } catch (error) {
      console.error(error);
      dispatch(showToast({ description: "Có lỗi xảy ra", status: "error" }));
    }
  };

  // --- Watch fields for live preview ---
  const avatar = form.watch("avatar");
  const firstName = form.watch("firstName");
  const lastName = form.watch("lastName");
  const racket = form.watch("racket") || "Chưa cập nhật";
  const shoes = form.watch("shoes") || "Chưa cập nhật";
  const level = form.watch("level");

  const fullName = `${firstName} ${lastName}`.trim();

  return (
    <>
      <BackNav pageName="Edit Profile" />
      <div className="max-w-[600px] mx-auto bg-white overflow-hidden">
        {/* ----- Live Preview Profile ----- */}
        <div className="relative h-40 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-3 text-white text-sm font-medium">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm hover:bg-white/20 transition">
              <span className="text-yellow-300 text-base">🏸</span>
              <span>Vợt: {racket}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm hover:bg-white/20 transition">
              <span className="text-emerald-300 text-base">👟</span>
              <span>Giày: {shoes}</span>
            </div>
          </div>
        </div>

        {/* Avatar + Name */}
        <div className="relative px-4 pb-4">
          <div className="flex justify-between items-center">
            <div className="relative -mt-12">
              <Avatar
                className="relative w-24 h-24 border-4 border-white shadow cursor-pointer group"
                onClick={handleAvatarClick}
              >
                <AvatarImage
                  src={avatar || undefined}
                  alt="avatar"
                  className="object-cover"
                />

                <AvatarFallback className="bg-gray-200 text-gray-600 font-semibold">
                  N/A
                </AvatarFallback>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <CameraIcon size={32} title="Ảnh" />
                </div>
              </Avatar>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </div>

            <button
              onClick={form.handleSubmit(handleSubmit)}
              disabled={
                uploadAvatarMutation.isPending ||
                updateProfileMutation.isPending
              }
              className="
                border border-gray-300 text-sm px-4 py-1.5 rounded-full font-semibold transition
                hover:bg-gray-100
                disabled:cursor-not-allowed
                disabled:opacity-50
                disabled:hover:bg-transparent
              "
            >
              {uploadAvatarMutation.isPending
                ? "Đang upload..."
                : updateProfileMutation.isPending
                ? "Đang lưu..."
                : "Lưu lại"}
            </button>
          </div>

          <div className="mt-2">
            <h2 className="text-lg font-bold text-gray-800">{fullName}</h2>
            <span className="text-sm text-gray-500 block">
              Level:{" "}
              {level == null ? "Newbie" : levelsMapping[level] ?? "Newbie"}
            </span>
          </div>
        </div>

        {/* ----- Editable Form ----- */}
        <div className="border-t border-gray-100 px-4 pb-6">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-4 mt-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Họ</FormLabel>
                      <FormControl>
                        <Input placeholder="Họ" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tên</FormLabel>
                      <FormControl>
                        <Input placeholder="Tên" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="level"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel>Trình độ</FormLabel>
                    <FormControl>
                      <LevelSinglePicker
                        isError={!!fieldState.error}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="racket"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vợt</FormLabel>
                    <FormControl>
                      <Input placeholder="Vợt (tuỳ chọn)" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="shoes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Giày</FormLabel>
                    <FormControl>
                      <Input placeholder="Giày (tuỳ chọn)" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* <Button type="submit" className="w-full">
              ✅ Lưu thay đổi
            </Button> */}
            </form>
          </Form>
        </div>
      </div>
    </>
  );
};

export default EditProfilePage;
