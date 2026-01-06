"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import Input from "@/components/Input";
import Modal, { type ModalProps } from "@/components/Modal";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { RequiredLabel } from "../pages/create";
import { useTranslation } from "react-i18next";

const ballTypeAddFormSchema = z.object({
  ballName: z.string().min(1, "Tên sân không được bỏ trống"),
});

type BallTypeAddFormSchema = z.infer<typeof ballTypeAddFormSchema>;

interface AddStadiumDialogProps extends ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBallType: (ballTypeId: number) => void;
}

export const AddBallTypeModal: React.FC<AddStadiumDialogProps> = ({
  isOpen,
  onBallType,
  onClose,
}) => {
  const { t } = useTranslation();
  const form = useForm<BallTypeAddFormSchema>({
    resolver: zodResolver(ballTypeAddFormSchema),
    defaultValues: {
      ballName: "",
    },
  });

  const handleAdd = (values: z.infer<typeof ballTypeAddFormSchema>) => {
    console.log("values", values);
    onBallType(3);
    form.reset();
    onClose();
  };

  return (
    <Modal
      title={t("post.shuttlecock_type_add_title")}
      isOpen={isOpen}
      onClose={onClose}
    >
      <div className="space-y-4">
        <p className="text-[14px]">
          {t("post.shuttlecock_type_add_description")}
        </p>

        <Form {...form}>
          <form className="space-y-3" onSubmit={form.handleSubmit(handleAdd)}>
            {/* Tên sân */}
            <FormField
              control={form.control}
              name="ballName"
              render={({ field }) => (
                <FormItem>
                  <RequiredLabel>
                    {t("post.shuttlecock_type_label")}
                  </RequiredLabel>
                  <FormControl>
                    <Input
                      placeholder={t("post.shuttlecock_type_placeholder")}
                      {...field}
                    />
                  </FormControl>
                  {/* <FormMessage /> */}
                </FormItem>
              )}
            />

            <div className="flex justify-end">
              <Button type="submit" className="w-full">
                {t("post.shuttlecock_type_add_button")}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </Modal>
  );
};
