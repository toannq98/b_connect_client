import React, { useRef } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import Input from "@/components/Input";
import { Button } from "@/components/ui/button";
import CameraIcon from "@/components/Icons/Camera";
import { LevelSinglePicker } from "@/components/LevelSinglePicker";
import { levelsMapping } from "@/constants/mappings";
import BackNav from "@/components/BackNav";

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

const EditProfilePage: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "Nong",
      lastName: "Toan",
      racket: "",
      shoes: "",
      // level: 3,
      avatar:
        "https://ui-avatars.com/api/?name=Nong+Toan&background=be185d&color=fff",
    },
  });

  // --- Handlers ---
  const handleAvatarClick = () => fileInputRef.current?.click();

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue("avatar", reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (values: ProfileFormValues) => {
    console.log("Profile saved:", values);
    alert("✅ Hồ sơ đã được lưu!");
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
              <div
                className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow cursor-pointer group"
                onClick={handleAvatarClick}
              >
                <img
                  src={avatar}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <CameraIcon size={32} title="Ảnh" />
                </div>
              </div>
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
              className="border border-gray-300 text-sm px-4 py-1.5 rounded-full hover:bg-gray-100 font-semibold transition"
            >
              💾 Lưu
            </button>
          </div>

          <div className="mt-2">
            <h2 className="text-lg font-bold text-gray-800">{fullName}</h2>
            <span className="text-sm text-gray-500 block">
              Level: {level ? levelsMapping[level] : "Chưa cập nhật"}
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
