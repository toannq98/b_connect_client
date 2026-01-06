type PhoneFormat = "334" | "343" | "dot";

export const formatPhoneNumber = (
  phone: string,
  style: PhoneFormat = "334"
): string => {
  const digits = phone.replace(/\D/g, "");

  switch (style) {
    case "334": // 3-3-4 vd: 086 293 1101
      return digits.replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3");

    case "343": // 3-4-3 vd: 0862 931 101
      return digits.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");

    case "dot": // dấu chấm vd: 086.293.1101
      return digits.replace(/(\d{3})(\d{3})(\d{4})/, "$1.$2.$3");

    default:
      return phone;
  }
};
