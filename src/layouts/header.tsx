import Button from "../components/button";
import ContextMenu from "../components/context-menu";

export const Header = () => (
  <header className="flex h-20 items-center justify-between border-divider border-b">
    <div className="flex items-center gap-2">
      <figure className="size-[34px] animate-pulse rounded-full bg-skeleton" />
      <figure className="h-[22px] w-[162px] animate-pulse rounded-lg bg-skeleton" />
    </div>

    <nav>
      <ul className="flex items-center gap-8">
        <li>
          <a className="simple-text text-black" href="/orders">
            Доска заказов
          </a>
        </li>
        <li>
          <a className="simple-text text-black" href="/tariffs">
            Тарифы
          </a>
        </li>
        <li>
          <a className="simple-text text-black" href="/contacts">
            Контакты
          </a>
        </li>
      </ul>
    </nav>
    <div className="relative flex items-center gap-[14px]">
      <Button>Разместить заказ</Button>
      <ContextMenu />
    </div>
  </header>
);
