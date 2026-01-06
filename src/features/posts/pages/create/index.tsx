"use client";

import { AddressSelectSearch } from "@/components/AddressSelectSearch";
import AreaPicker from "@/components/AreaPicker";
import BackNav from "@/components/BackNav";
import { BallTypeSelectSearch } from "@/components/BallTypeSelectSearch";
import { DatePicker } from "@/components/DatePicker";
import GenderPicker from "@/components/GenderPicker";
import CloseIcon from "@/components/Icons/Close";
import Input from "@/components/Input";
import { LevelRangePicker } from "@/components/LevelRangePicker";
import { LevelSinglePicker } from "@/components/LevelSinglePicker";
import { TimePicker } from "@/components/TimePicker";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { maxDate, today } from "@/utils/format-date";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { AddBallTypeModal } from "../../components/AddBallTypeModal";
import { AddStadiumModal } from "../../components/AddStadiumModal";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { formSchema } from "./schemas";

export const RequiredLabel: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <FormLabel className="gap-1">
    {children} <span className="text-red-500">*</span>
  </FormLabel>
);

const PostCreatePage: React.FC = () => {
  const { t } = useTranslation();
  const [openAddCourt, setOpenAddCourt] = useState<boolean>(false);
  const [openAddBallType, setOpenAddBallType] = useState<boolean>(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      area: "HN",
      courtNumber: "",
      phone: "",
      startTime: "",
      endTime: "",
      date: "",
      hasPlayers: false,
      slots: [],
      courtId: undefined, // chưa chọn sân
      ballType: undefined, // chưa chọn loại cầu
      male: undefined,
      feMale: undefined,
      genderMode: "all",
    },
  });
  // form.setValue("court")
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "slots",
  });

  const hasPlayers = form.watch("hasPlayers");
  const genderMode = form.watch("genderMode");

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("values", values);
  }

  return (
    <>
      <div className="pb-8">
        <BackNav pageName="Tạo tin" />
        <div className="px-4 pt-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Khu vực */}
              <FormField
                control={form.control}
                name="area"
                render={({ field }) => (
                  <FormItem>
                    <RequiredLabel>{t("post.area")}</RequiredLabel>
                    <FormControl>
                      <AreaPicker
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/*Tên sân */}
              <FormField
                control={form.control}
                name="courtId"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <RequiredLabel>
                      {t("post.select_court_label")}
                    </RequiredLabel>
                    <FormControl>
                      <AddressSelectSearch
                        placeholder={t("post.select_court_label")}
                        openAddCourt={() => setOpenAddCourt(true)}
                        value={field.value}
                        onChange={field.onChange}
                        isError={!!fieldState.error}
                      />
                    </FormControl>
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
                      <RequiredLabel>
                        {t("post.court_number_label")}
                      </RequiredLabel>
                      <FormControl>
                        <Input
                          placeholder={t("post.court_number_placeholder")}
                          onlyNumber
                          maxLength={2}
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
                      <RequiredLabel>
                        {t("post.phone_number_label")}
                      </RequiredLabel>
                      <FormControl>
                        <Input
                          onlyNumber
                          placeholder={t("post.phone_number_placeholder")}
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="ballType"
                  render={({ field, fieldState }) => (
                    <FormItem>
                      <FormLabel>{t("post.ball_type_label")}</FormLabel>
                      <FormControl>
                        <BallTypeSelectSearch
                          placeholder={t("post.ball_type_placeholder")}
                          openAddBallType={() => setOpenAddBallType(true)}
                          value={field.value}
                          onChange={field.onChange}
                          isError={!!fieldState.error}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field, fieldState }) => (
                    <FormItem>
                      <RequiredLabel>
                        {t("post.select_date_label")}
                      </RequiredLabel>
                      <FormControl>
                        <DatePicker
                          placeholder={t("post.select_date_placehoder")}
                          disabled={(date: Date) =>
                            date < today || date > maxDate
                          }
                          value={field.value}
                          onChange={field.onChange}
                          isError={!!fieldState.error}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              {/* Thời gian */}
              <div className="grid grid-cols-1 sm:grid-cols-[138px_138px_1fr] gap-4">
                <FormField
                  control={form.control}
                  name="startTime"
                  render={({ field, fieldState }) => (
                    <FormItem>
                      <RequiredLabel>
                        {t("post.start_time_label")}
                      </RequiredLabel>
                      <FormControl>
                        <TimePicker
                          placeholder={t("post.select_time")}
                          value={field.value}
                          onChange={field.onChange}
                          isError={!!fieldState.error}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="endTime"
                  render={({ field, fieldState }) => (
                    <FormItem>
                      <RequiredLabel>{t("post.end_time_label")}</RequiredLabel>
                      <FormControl>
                        <TimePicker
                          placeholder={t("post.select_time")}
                          value={field.value}
                          onChange={field.onChange}
                          isError={!!fieldState.error}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
              {/* Gender Mode */}
              <FormField
                control={form.control}
                name="genderMode"
                render={({ field }) => (
                  <FormItem className="mb-4">
                    <h3 className="font-medium mb-2 flex gap-1 items-center">
                      <span>{t("post.recruit_members")}</span>
                      <span className="text-red-500">*</span>
                    </h3>
                    <FormControl>
                      <RadioGroup
                        value={field.value}
                        onValueChange={field.onChange}
                        className="flex gap-6"
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="all" id="all" />
                          <label htmlFor="all">{t("post.both_gender")}</label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="maleOnly" id="maleOnly" />
                          <label htmlFor="maleOnly">
                            {t("post.only_male")}
                          </label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="femaleOnly" id="femaleOnly" />
                          <label htmlFor="femaleOnly">
                            {t("post.only_female")}
                          </label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Male - Female Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {/* Male */}
                {(genderMode === "maleOnly" || genderMode === "all") && (
                  <div className="rounded-xl border border-gray-200 p-4 shadow-sm bg-white flex flex-col flex-1">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      👨 {t("post.male")}
                    </h4>
                    <div className="grid gap-4 flex-1">
                      {/* Male Fields */}
                      <FormField
                        control={form.control}
                        name="male.slotNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                placeholder={t("post.enter_male_slots")}
                                onlyNumber
                                maxLength={1}
                                min={0}
                                max={8}
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="male.rangeLevel"
                        render={({ field, fieldState }) => (
                          <FormItem>
                            <FormControl>
                              <LevelRangePicker
                                placeholder={t("post.select_level")}
                                value={field.value}
                                onChange={field.onChange}
                                isError={!!fieldState.error}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="male.price"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                placeholder={t("post.enter_male_price")}
                                onlyNumber
                                maxLength={3}
                                suffix="K"
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                )}

                {/* Female */}
                {(genderMode === "femaleOnly" || genderMode === "all") && (
                  <div className="rounded-xl border border-gray-200 p-4 shadow-sm bg-white flex flex-col flex-1">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      👩 {t("post.female")}
                    </h4>
                    <div className="grid gap-4 flex-1">
                      {/* Female Fields */}
                      <FormField
                        control={form.control}
                        name="feMale.slotNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                placeholder={t("post.enter_female_slots")}
                                onlyNumber
                                maxLength={1}
                                min={0}
                                max={8}
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="feMale.rangeLevel"
                        render={({ field, fieldState }) => (
                          <FormItem>
                            <FormControl>
                              <LevelRangePicker
                                placeholder={t("post.select_level")}
                                value={field.value}
                                onChange={field.onChange}
                                isError={!!fieldState.error}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="feMale.price"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                placeholder={t("post.enter_female_price")}
                                onlyNumber
                                suffix="K"
                                maxLength={3}
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                )}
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
                          append({ name: "", level: undefined, gender: "1" });
                        }
                      }}
                    />
                    <label className="text-sm font-medium">
                      {t("post.already_have_players")}
                    </label>
                  </div>
                )}
              />

              {/* Thêm slot có sẵn */}
              {hasPlayers && (
                <>
                  <div className="flex justify-between items-center">
                    <h3 className="text-[16px] font-medium">
                      {t("post.add_existing_slot")}
                    </h3>
                    {fields.length < 8 && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          append({ name: "", level: undefined, gender: "1" });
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
      {/* Modal thêm sân mới */}
      <AddStadiumModal
        onAddCourt={(newCourtId) => {
          form.setValue("courtId", newCourtId, {
            shouldValidate: true,
            shouldDirty: true,
          });
        }}
        isOpen={openAddCourt}
        onClose={() => setOpenAddCourt(false)}
      />
      {/* Modal thêm loại mới */}
      <AddBallTypeModal
        onBallType={(ballTypeId) => {
          form.setValue("ballType", ballTypeId, {
            shouldValidate: true,
            shouldDirty: true,
          });
        }}
        isOpen={openAddBallType}
        onClose={() => setOpenAddBallType(false)}
      />
    </>
  );
};

export default PostCreatePage;
