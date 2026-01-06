"use client";

import GenderPicker from "@/components/GenderPicker";
import CloseIcon from "@/components/Icons/Close";
import Input from "@/components/Input";
import { LevelSinglePicker } from "@/components/LevelSinglePicker";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useFieldArray, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import type { UserSlot } from "..";

const slotSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Tên phải có ít nhất 2 ký tự" })
    .max(7, { message: "Không bao gồm họ và tên đệm" }),
  level: z.number().optional(),
  gender: z.enum(["0", "1"]),
});

const formSchema = z.object({
  slots: z.array(slotSchema).min(1).max(2),
});

interface AddPlayerFormProps {
  mode: "add" | "edit";
  handleSubmitForm: (values: z.infer<typeof formSchema>) => void;
  setUserSlots: React.Dispatch<React.SetStateAction<UserSlot[]>>;
  userSlots: UserSlot[];
}

const AddPlayerForm: React.FC<AddPlayerFormProps> = ({
  handleSubmitForm,
  setUserSlots,
  mode,
  userSlots,
}) => {
  const { t } = useTranslation();
  // const [formValues, setFormValues] = useState<z.infer<typeof formSchema>>({
  //   slots: [{ name: "", level: 1, gender: "1" }],
  // });
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      slots: [{ name: "", level: undefined, gender: "1" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "slots",
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    handleSubmitForm(values);
    // setFormValues(values);
  }

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div
            className={`grid gap-3 ${
              fields.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
            }`}
          >
            {fields.map((slot, index) => (
              <div
                key={slot.id}
                className="p-3 pt-5 border border-main-border rounded-md space-y-3 relative"
              >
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
                          value={field.value}
                          isError={!!fieldState.error}
                          onChange={field.onChange}
                        />
                      </FormControl>
                      {/* <FormMessage /> */}
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`slots.${index}.gender`}
                  render={({ field }) => (
                    <FormItem className="mb-0">
                      <FormControl>
                        <GenderPicker
                          value={field.value}
                          onChange={field.onChange}
                        />
                      </FormControl>
                      {/* <FormMessage /> */}
                    </FormItem>
                  )}
                />

                {(fields.length > 1 || userSlots.length > 0) && (
                  <div
                    className="absolute top-[-10px] right-[-10px] cursor-pointer w-6 h-6 rounded-md"
                    onClick={() => remove(index)}
                  >
                    <CloseIcon />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            {fields.length < 2 && (
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  append({ name: "", level: undefined, gender: "1" })
                }
                className="flex-1 gap-1"
              >
                <Plus className="w-4 h-4" /> {t("post.add_player")}
              </Button>
            )}
            {mode === "add" ? (
              <Button type="submit" className="flex-1">
                {t("post.join")}
              </Button>
            ) : (
              <Button type="submit" className="flex-1">
                {t("post.edit_slot")}
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
};

export default AddPlayerForm;
