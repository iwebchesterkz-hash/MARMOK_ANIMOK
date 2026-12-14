import {Metadata} from "next";
import BioPage from "@/src/bio-page-content";

export const metadata: Metadata = {
  title: 'МАРМОК АНИМОК — приключения Мармока!',
  description: 'МАРМОК АНИМОК — авторская юмористическая анимация по мотивам видео и игровых приключений Мармока! Подписывайся на Telegram и YouTube!',
  openGraph: {
    title: 'МАРМОК АНИМОК — приключения Мармока!',
    description: 'МАРМОК АНИМОК — авторская юмористическая анимация по мотивам видео и игровых приключений Мармока!. Подписывайся на Telegram и YouTube!',
    type: 'website',
  },
};
export default function MainPage() {


  return (
     <BioPage />
  );
}
