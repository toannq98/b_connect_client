"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import Input from "@/components/Input";
import Modal, { type ModalProps } from "@/components/Modal";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { RequiredLabel } from "../pages/create";
import { useTranslation } from "react-i18next";
import { TranslatedFormMessage } from "@/components/TranslatedFormMessage";

const courtAddFormSchema = z.object({
  courtName: z.string().min(1, "Tên sân không được bỏ trống"),
  mapLink: z
    .string()
    .refine(
      (val) => val.includes("google.com/maps") || val.includes("goo.gl/maps"),
      { message: "google_map_link_invalid" }
    ),
});

type CourtAddFormSchema = z.infer<typeof courtAddFormSchema>;

interface AddStadiumDialogProps extends ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCourt: (newCourtId: number) => void;
}

export const AddStadiumModal: React.FC<AddStadiumDialogProps> = ({
  isOpen,
  onAddCourt,
  onClose,
}) => {
  const { t } = useTranslation();
  const form = useForm<CourtAddFormSchema>({
    resolver: zodResolver(courtAddFormSchema),
    defaultValues: {
      courtName: "",
      mapLink: "",
    },
  });

  const handleAdd = (values: z.infer<typeof courtAddFormSchema>) => {
    console.log("values", values);
    onAddCourt(2);
    form.reset();
    onClose();
  };

  return (
    <Modal
      title={t("post.add_new_court_title")}
      isOpen={isOpen}
      onClose={onClose}
    >
      <div className="space-y-4">
        <p className="text-[14px]">{t("post.add_new_court_description")}</p>

        <Form {...form}>
          <form className="space-y-3" onSubmit={form.handleSubmit(handleAdd)}>
            {/* Tên sân */}
            <FormField
              control={form.control}
              name="courtName"
              render={({ field }) => (
                <FormItem>
                  <RequiredLabel>{t("post.court_name_label")}</RequiredLabel>
                  <FormControl>
                    <Input
                      placeholder={t("post.court_name_placeholder")}
                      {...field}
                    />
                  </FormControl>
                  {/* <FormMessage /> */}
                </FormItem>
              )}
            />

            {/* Link google map */}
            <FormField
              control={form.control}
              name="mapLink"
              render={({ field }) => (
                <FormItem>
                  <RequiredLabel>
                    {t("post.google_map_link_label")}
                  </RequiredLabel>
                  <FormControl>
                    <Input
                      placeholder={t("post.google_map_link_placeholder")}
                      {...field}
                    />
                  </FormControl>
                  <TranslatedFormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end">
              <Button type="submit" className="w-full">
                {t("post.add_court_button")}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </Modal>
  );
};
