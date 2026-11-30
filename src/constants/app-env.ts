import { AppEnv } from "@/constants/enums";

function readAppEnv(): AppEnv {
  if (process.env.NEXT_PUBLIC_APP_ENV === AppEnv.Staging) return AppEnv.Staging;
  return AppEnv.Production;
}

export const APP_ENV: AppEnv = readAppEnv();
export const IS_INDEXABLE: boolean = APP_ENV === AppEnv.Production;
