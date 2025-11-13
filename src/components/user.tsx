import IconWarning from "../assets/icons/warn-ico.svg?react";
import ImgAvatar from "../assets/images/avatar-img.png";
import { formatFullName } from "../utils/format-full-name";

const User = ({ isWarning, companyName, fullName }: { isWarning?: boolean; companyName?: string; fullName?: string }) => (
  <div className="flex cursor-pointer items-center gap-3 px-4 py-2">
    <div className="relative size-12 rounded-full" style={{ backgroundImage: `url(${ImgAvatar})` }}>
      {isWarning && <IconWarning className="absolute top-0 right-0 size-[15px] rounded-full bg-white" />}
    </div>
    <div className="flex flex-col items-start">
      {companyName ? <p className="simple-text text-2">{companyName}</p> : <div className="h-4 w-24 animate-pulse rounded-lg bg-skeleton" />}
      {fullName ? (
        <p className="simple-text text-4">{formatFullName(fullName)}</p>
      ) : (
        <div className="mt-1 h-3 w-32 animate-pulse rounded-lg bg-skeleton" />
      )}
    </div>
  </div>
);

export default User;
