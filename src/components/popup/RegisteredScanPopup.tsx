import PopupLayout from "@/layout/PopupLayout";
import {
  Business,
  Person,
  ReplayCircleFilled,
  WatchLater,
} from "@mui/icons-material";
import QuickAttendButton from "../QuickAttendButton";
import { useLocale, useTranslations } from "next-intl";
import { UserInformationQRCode } from "@/service/participant";
import { formatDateToTime, toTitleCaseExceptOf } from "@/utils/function";
import { BASE_PATH } from "@/utils/const";
import Image from "next/image";

interface RegisteredScanPopupProps {
  scannedUser: UserInformationQRCode;
  note: string;
  setNote: (s: string) => void;
  handleSubmit: (e: React.MouseEvent<Element, MouseEvent>) => void;
}

function RegisteredScanPopup({
  scannedUser,
  note,
  setNote,
  handleSubmit,
}: RegisteredScanPopupProps) {
  const locale = useLocale();
  const tScan = useTranslations("scan");
  const tCommon = useTranslations("common");

  const checkInTime = new Date(scannedUser.check_in_time);

  const firstName =
    locale === "th-th" ? scannedUser.firstname_th : scannedUser.firstname_en;

  const lastName =
    locale === "th-th" ? scannedUser.surname_th : scannedUser.surname_en;

  const faculty =
    locale === "th-th"
      ? scannedUser.organization_th
      : scannedUser.organization_en;

  return (
    <PopupLayout className="relative bg-neutral-white w-[349px] rounded-4xl">
      {/* Header */}
      <div className="w-full h-fit p-6 bg-warning rounded-t-4xl flex justify-center items-center mb-6">
        <ReplayCircleFilled
          className="text-white"
          sx={{ width: 40, height: 40 }}
        />
        <p className="ml-2 headline-large-emphasized text-white translate-y-1.5">
          {tScan("registeredTitle")}
        </p>
      </div>

      {/* Image */}
      <Image
        width={120}
        height={150}
        src={`${BASE_PATH}/scan_placeholder.png`}
        alt="Scan Placeholder"
        className="mx-auto mb-4"
      />

      {/* Content */}
      <div className="flex flex-col px-4 py-6">
        {/* Information */}
        <div className="flex flex-col gap-2 mb-8">
          <p className="title-medium-emphasized">
            {tScan("participantDetails")}
          </p>

          {/* Name */}
          <div className="flex gap-2">
            <Person className="text-primary" sx={{ width: 16, height: 16 }} />
            <div className="flex flex-col -translate-y-1">
              <p className="body-medium-primary">
                {firstName} {lastName}
              </p>
              {scannedUser.ref_id && (
                <p className="body-medium-primary">
                  {tScan("studentId")} {scannedUser.ref_id}
                </p>
              )}
            </div>
          </div>

          {/* Faculty */}
          <div className="flex gap-2">
            <Business className="text-primary" sx={{ width: 16, height: 16 }} />
            <p className="body-medium-primary -translate-y-1">
              {toTitleCaseExceptOf(faculty ?? "-")}
            </p>
          </div>

          {/* Time */}
          <div className="flex gap-2">
            <WatchLater
              className="text-primary"
              sx={{ width: 16, height: 16 }}
            />
            <p className="body-medium-primary -translate-y-1">
              {tScan("registeredAt")} {formatDateToTime(checkInTime)}
            </p>
          </div>
        </div>

        {/* Note */}
        <form className="flex flex-col gap-2 mb-6">
          <p className="title-medium-emphasized">{tScan("note")}</p>
          <input
            className="w-full h-11 border border-neutral-400 focus:outline-none rounded-md px-3"
            value={note}
            placeholder={tScan("notePlaceholder")}
            onChange={e => setNote(e.target.value)}
          />
        </form>

        {/* Buttons */}
        <div className="flex justify-center items-center gap-2 flex-wrap">
          <QuickAttendButton
            type="text"
            variant="filled"
            onClick={e => handleSubmit(e)}
          >
            <p>{tCommon("confirm")}</p>
          </QuickAttendButton>
        </div>
      </div>
    </PopupLayout>
  );
}

export default RegisteredScanPopup;
