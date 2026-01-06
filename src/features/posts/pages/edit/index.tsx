"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import AreaPicker from "@/components/AreaPicker";
import BackNav from "@/components/BackNav";
import GenderPicker from "@/components/GenderPicker";
import CloseIcon from "@/components/Icons/Close";
import Input from "@/components/Input";
import { LevelRangePicker } from "@/components/LevelRangePicker";
import { LevelSinglePicker } from "@/components/LevelSinglePicker";
import { TimePicker } from "@/components/TimePicker";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus } from "lucide-react";
import { DatePicker } from "@/components/DatePicker";

const phoneRegex = /^0\d{9}$/;

const slotSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Tên phải có ít nhất 2 ký tự" })
    .max(7, { message: "Không bao gồm họ và tên đệm" }),
  level: z.number(),
  gender: z.enum(["0", "1"]),
});

// Schema chung
const baseSchema = {
  courtName: z.string().optional(),
  area: z.string().min(1, "Vui lòng chọn khu vực"),
  mapLink: z
    .string()
    .refine(
      (val) => val.includes("google.com/maps") || val.includes("goo.gl/maps"),
      { message: "Link google map không hợp lệ" }
    ),
  courtNumber: z.string().min(1, "Vui lòng nhập số sân"),
  courtAddress: z.string().min(5, "Địa chỉ phải có ít nhất 5 ký tự"),
  phone: z.string().regex(phoneRegex, "Số điện thoại không hợp lệ"),
  startTime: z.string().min(1, "Vui lòng chọn thời gian bắt đầu"),
  endTime: z.string().min(1, "Vui lòng chọn thời gian kết thúc"),
  date: z.string().min(1, "Vui lòng chọn ngày"),
  rangeLevel: z.tuple([z.number(), z.number()]),
  courtType: z.string().optional(),
  maxSlot: z.string().optional(),
};

// Schema khi chưa có người chơi
const noPlayersSchema = z.object({
  ...baseSchema,
  hasPlayers: z.literal(false),
  slots: z.any().optional(), // không cần validate
});

// Schema khi có người chơi
const withPlayersSchema = z.object({
  ...baseSchema,
  hasPlayers: z.literal(true),
  slots: z.array(slotSchema).min(1, "Vui lòng nhập ít nhất 1 slot"),
});

// Union schema
const formSchema = z.union([noPlayersSchema, withPlayersSchema]);

const RequiredLabel: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <FormLabel>
    {children} <span className="text-red-500">*</span>
  </FormLabel>
);

const PostEditPage: React.FC = () => {
  const { t } = useTranslation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      area: "HN",
      courtAddress: "",
      mapLink: "",
      courtNumber: "",
      phone: "",
      startTime: "",
      endTime: "",
      date: "",
      rangeLevel: [1, 7],
      courtType: "",
      maxSlot: "",
      hasPlayers: false,
      slots: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "slots",
  });

  const hasPlayers = form.watch("hasPlayers");

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("values", values);
  }

  return (
    <div className="pb-8">
      <BackNav pageName="Sửa tin" />
      <div className="px-4 pt-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Khu vực */}
            <FormField
              control={form.control}
              name="area"
              render={({ field }) => (
                <FormItem>
                  <RequiredLabel>Khu Vực</RequiredLabel>
                  <FormControl>
                    <AreaPicker value={field.value} onChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />

            {/*Tên sân */}
            <FormField
              control={form.control}
              name="courtName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tên sân</FormLabel>
                  <FormControl>
                    <Input placeholder="Nhập tên loại cầu" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            {/* Địa chỉ sân */}
            <FormField
              control={form.control}
              name="courtAddress"
              render={({ field }) => (
                <FormItem>
                  <RequiredLabel>Địa chỉ sân</RequiredLabel>
                  <FormControl>
                    <Input placeholder="Nhập địa chỉ sân" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            {/* Link google map */}
            <FormField
              control={form.control}
              name="mapLink"
              render={({ field }) => (
                <FormItem>
                  <RequiredLabel>Link google map</RequiredLabel>
                  <FormControl>
                    <Input placeholder="Nhập link map" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Grid: số sân, số ĐT, loại cầu, slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="courtNumber"
                render={({ field }) => (
                  <FormItem>
                    <RequiredLabel>Sân số mấy</RequiredLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập số sân"
                        type="number"
                        min={1}
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <RequiredLabel>Số ĐT (zalo)</RequiredLabel>
                    <FormControl>
                      <Input placeholder="Nhập số ĐT" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="courtType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Loại cầu</FormLabel>
                    <FormControl>
                      <Input placeholder="Nhập tên loại cầu" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="maxSlot"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Số slot max</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập số slot"
                        type="number"
                        min={0}
                        max={8}
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            {/* Thời gian */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="startTime"
                render={({ field }) => (
                  <FormItem>
                    <RequiredLabel>TG bắt đầu</RequiredLabel>
                    <FormControl>
                      <TimePicker
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="endTime"
                render={({ field }) => (
                  <FormItem>
                    <RequiredLabel>TG kết thúc</RequiredLabel>
                    <FormControl>
                      <TimePicker
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            {/* Ngày chơi + Trình độ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <RequiredLabel>Chọn ngày chơi</RequiredLabel>
                    <FormControl>
                      <DatePicker
                        disabled={(date) => date < new Date()}
                        onChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="rangeLevel"
                render={({ field }) => (
                  <FormItem>
                    <RequiredLabel>Khoảng trình độ</RequiredLabel>
                    <FormControl>
                      <LevelRangePicker
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            {/* Checkbox bật tắt phần slot có sẵn */}
            <FormField
              control={form.control}
              name="hasPlayers"
              render={({ field }) => (
                <div className="flex items-center gap-2">
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={(val) => {
                      const checked = !!val;
                      field.onChange(checked);

                      if (checked && fields.length === 0) {
                        append({ name: "", level: 1, gender: "1" });
                      }
                    }}
                  />
                  <label className="text-sm font-medium">
                    Bạn đã có sẵn vài người chơi
                  </label>
                </div>
              )}
            />

            {/* Thêm slot có sẵn */}
            {hasPlayers && (
              <>
                <div className="flex justify-between items-center">
                  <h3 className="text-[16px] font-medium">Thêm slot có sẵn</h3>
                  {fields.length < 8 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        append({ name: "", level: 1, gender: "1" });
                      }}
                      className="gap-1"
                      size="sm"
                    >
                      <Plus className="w-4 h-4" /> {t("post.add_player")}
                    </Button>
                  )}
                </div>

                <div className="space-y-3">
                  {fields.map((slot, index) => (
                    <div
                      key={slot.id}
                      className="p-3 border rounded-lg bg-gray-50 relative"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <FormField
                          control={form.control}
                          name={`slots.${index}.name`}
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input
                                  placeholder={t("post.name")}
                                  maxLength={7}
                                  {...field}
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name={`slots.${index}.level`}
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <LevelSinglePicker
                                  value={field.value}
                                  onChange={field.onChange}
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name={`slots.${index}.gender`}
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <GenderPicker
                                  value={field.value}
                                  onChange={field.onChange}
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                      </div>
                      {/* Nút xoá */}
                      <div
                        className="absolute top-[-10px] right-[-10px] cursor-pointer w-6 h-6 rounded-md"
                        onClick={() => {
                          remove(index);
                          if (fields.length === 1) {
                            form.setValue("hasPlayers", false);
                          }
                        }}
                      >
                        <CloseIcon />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="pt-2">
              <Button type="submit" className="w-full">
                {t("post.submit_create_post")}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default PostEditPage;
