import { useQuery } from "@tanstack/react-query";
import React from "react";
import { fetchUserInfo } from "../api/user-info";
import IconWarning from "../assets/icons/warn-ico.svg?react";
import { cn } from "../libs/cn";
import { formatDate } from "../utils/format-date";
import User from "./user";

type MenuItem = {
  label: string;
  count?: number;
  badge?: string;
  warning?: boolean;
};

const ContextMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  const { data } = useQuery({
    queryKey: ["userInfo"],
    queryFn: ({ signal }) => fetchUserInfo({ signal }),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  const menuItems: MenuItem[] = React.useMemo(() => {
    if (!data) {
      return [
        { label: "Мои заказы" },
        { label: "Исходящие отклики" },
        { label: "Входящие заказы" },
        { label: "Кабинет" },
        { label: "Электронные подписи" },
        { label: "Выход" },
      ];
    }

    return [
      { label: "Мои заказы", count: data.myOrdersCount },
      { label: "Исходящие отклики", count: data.outgoingResponsesCount },
      {
        label: "Входящие заказы",
        count: data.incomingOrdersCount,
        badge: data.unreadIncomingOrdersCount > 0 ? `+${data.unreadIncomingOrdersCount}` : undefined,
      },
      { label: "Кабинет" },
      { label: "Электронные подписи", warning: data?.warning },
      { label: "Выход" },
    ];
  }, [data]);

  const handleClick = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen && menuRef.current) {
      menuRef.current.focus();
    }
  };

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (menuRef.current && !menuRef.current.contains(event.relatedTarget as Node)) {
      setIsMenuOpen(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick();
    }
  };

  const items = menuItems.map((item) => (
    <button
      className={cn("simple-text flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-start text-2 hover:bg-gray-0")}
      key={item.label}
      type="button"
    >
      <p>{item.label}</p>
      {(item.count !== undefined || item.badge || item.warning) && (
        <div className="flex items-center gap-1.5">
          {item.count !== undefined && <p>{item.count}</p>}
          {item.badge && <div className="rounded-full bg-brand-deep-blue px-[7px] py-1 text-white leading-5">{item.badge}</div>}
          {item.warning && (
            <p>
              <IconWarning className="size-[18px] rounded-full bg-white" />
            </p>
          )}
        </div>
      )}
    </button>
  ));

  return (
    // biome-ignore lint/a11y/useSemanticElements: Cannot use button inside button
    <div
      aria-expanded={isMenuOpen}
      className="relative w-[308px] text-left"
      onBlur={handleBlur}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      ref={menuRef}
      role="button"
      tabIndex={0}
    >
      <div className={cn("relative rounded-t-lg", isMenuOpen ? "bg-white shadow-md" : "bg-inherit")}>
        <User companyName={data?.companyName || ""} fullName={data?.fullName || ""} isWarning={data?.warning} />

        {isMenuOpen && (
          <div className="absolute top-[64px] w-full rounded-b-lg bg-white px-1 pb-2 shadow-md">
            <div className="mt-2 flex flex-col items-start">
              <p className="simple-text px-3 text-2">Тариф Unlimited PRO</p>
              {data?.subscriptionExpirationDate ? (
                <p className="simple-text px-[13px] text-4">{`Активен до ${formatDate(data.subscriptionExpirationDate)}`}</p>
              ) : (
                <div className="mx-[13px] h-4 w-12 animate-pulse rounded-lg bg-skeleton" />
              )}
            </div>

            <div className="mt-1 flex flex-col items-start">{items}</div>

            <div className="mt-3 w-full border-divider border-t px-[7.75px]" />

            <div className="mt-3 w-full">
              <User companyName={data?.companyName} fullName={data?.fullName} />
              <User companyName={data?.companyName} fullName={data?.fullName} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContextMenu;
