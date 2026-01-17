import Image from "next/image"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { siTelegram, siInstagram, siMessenger } from "simple-icons"

export default function Header() {
  return (
    <header className="flex items-center justify-between w-full px-3 sm:px-6 py-3 sm:py-4 border-b bg-gradient-to-r from-gray-200 to-gray-300">
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Avatar с логотипом */}
        <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
          <AvatarImage src="/logo2.png" alt="Logo" />
        </Avatar>

        {/* Адрес и телефон */}
        <div className="flex flex-col">
          <a
            href="https://yandex.ru/maps/?text=г. Екатеринбург, ул. Отто Шмидта 58, офис 315, 3 этаж"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] sm:text-xs md:text-sm lg:text-base font-montserrat text-gray-700 hover:text-gray-900 transition-colors"
          >
            г. Екатеринбург, ул. Отто Шмидта 58, офис 315, 3 этаж
          </a>
          <a
            href="tel:+79122285809"
            className="text-[10px] sm:text-xs md:text-sm lg:text-base font-montserrat text-gray-700 hover:text-gray-900 transition-colors mt-0.5 sm:mt-1"
          >
            +7 (912) 228-58-09
          </a>
        </div>
      </div>

      {/* Кнопка и иконки соцсетей справа */}
      <div className="flex items-center gap-1 sm:gap-3">
        <Button className="font-montserrat bg-black text-white hover:bg-gray-800 text-xs sm:text-sm px-2 sm:px-4 py-1.5 sm:py-2 hidden sm:inline-flex">
          Получить бесплатную консультацию
        </Button>
        {/* Telegram */}
        <Button
          variant="ghost"
          size="icon"
          asChild
          className="hover:opacity-80 h-8 w-8 sm:h-10 sm:w-10"
        >
          <a href="#" aria-label="Telegram">
            <svg
              role="img"
              viewBox="0 0 24 24"
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill={`#${siTelegram.hex}`}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d={siTelegram.path} />
            </svg>
          </a>
        </Button>

        {/* Messenger Max */}
        <Button
          variant="ghost"
          size="icon"
          asChild
          className="hover:opacity-80 h-8 w-8 sm:h-10 sm:w-10 hidden sm:inline-flex"
        >
          <a href="#" aria-label="Messenger Max">
            <svg
              role="img"
              viewBox="0 0 24 24"
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill={`#${siMessenger.hex}`}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d={siMessenger.path} />
            </svg>
          </a>
        </Button>

        {/* Instagram */}
        <Button
          variant="ghost"
          size="icon"
          asChild
          className="hover:opacity-80 h-8 w-8 sm:h-10 sm:w-10"
        >
          <a href="#" aria-label="Instagram">
            <svg
              role="img"
              viewBox="0 0 24 24"
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill={`#${siInstagram.hex}`}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d={siInstagram.path} />
            </svg>
          </a>
        </Button>

        {/* Иконка телефона */}
        <Button
          variant="ghost"
          size="icon"
          asChild
          className="hover:opacity-80 h-8 w-8 sm:h-10 sm:w-10"
        >
          <a href="tel:+79122285809" aria-label="Телефон">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="#25D366"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
          </a>
        </Button>
      </div>
    </header>
  )
}
