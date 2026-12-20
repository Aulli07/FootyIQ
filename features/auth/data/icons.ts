import {
  LuLockKeyhole,
  LuMail,
  LuPhone,
  LuUser,
  LuUserRound,
} from "react-icons/lu";
import type { IconType } from "react-icons/lib";

export const icons: Record<string, IconType> = {
  firstName: LuUser,
  lastName: LuUser,
  username: LuUserRound,
  identifier: LuUserRound,
  phoneNo: LuPhone,
  password: LuLockKeyhole,
  email: LuMail,
};
