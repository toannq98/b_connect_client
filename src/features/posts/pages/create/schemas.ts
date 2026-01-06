import { z } from "zod";
const phoneRegex = /^0\d{9}$/;

const genderGroupSchema = z.object({
  slotNumber: z.string().min(1, "Vui lòng nhập số slot"),
  rangeLevel: z.array(z.number()).min(1, "Vui lòng chọn khoảng trình độ"),
  price: z.string().min(1, "Vui lòng nhập giá"),
});

const slotSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Tên phải có ít nhất 2 ký tự" })
    .max(7, { message: "Không bao gồm họ và tên đệm" }),
  level: z.number({ message: "Vui lòng chọn trình độ" }),
  gender: z.enum(["0", "1"]), // 0 = nữ, 1 = nam
});

const baseSchema = {
  area: z.string().min(1, "Vui lòng chọn khu vực"),
  courtId: z.number({ message: "Vui lòng chọn sân" }),
  courtNumber: z.string().min(1, "Vui lòng nhập số sân"),
  phone: z.string().regex(phoneRegex, "Số điện thoại không hợp lệ"),
  startTime: z.string().min(1, "Vui lòng chọn thời gian bắt đầu"),
  endTime: z.string().min(1, "Vui lòng chọn thời gian kết thúc"),
  date: z.string().min(1, "Vui lòng chọn ngày"),
  ballType: z.number({ message: "Vui lòng chọn loại cầu" }),
};

// ----------------------
// Schema cho từng genderMode
// ----------------------
const maleOnlyBase = z.object({
  ...baseSchema,
  genderMode: z.literal("maleOnly"),
  male: genderGroupSchema,
  feMale: z.undefined().optional(),
});

const femaleOnlyBase = z.object({
  ...baseSchema,
  genderMode: z.literal("femaleOnly"),
  feMale: genderGroupSchema,
  male: z.undefined().optional(),
});

const allBase = z.object({
  ...baseSchema,
  genderMode: z.literal("all"),
  male: genderGroupSchema,
  feMale: genderGroupSchema,
});

// ----------------------
// Thêm phân nhánh theo hasPlayers
// ----------------------
function withHasPlayers<T extends z.ZodRawShape>(schema: z.ZodObject<T>) {
  return z.discriminatedUnion("hasPlayers", [
    schema.extend({
      hasPlayers: z.literal(false),
      slots: z.any().optional(),
    }),
    schema.extend({
      hasPlayers: z.literal(true),
      slots: z.array(slotSchema).min(1, "Vui lòng nhập ít nhất 1 slot"),
    }),
  ]);
}

// ----------------------
// Final formSchema
// ----------------------
export const formSchema = z.discriminatedUnion("genderMode", [
  withHasPlayers(maleOnlyBase),
  withHasPlayers(femaleOnlyBase),
  withHasPlayers(allBase),
]);
