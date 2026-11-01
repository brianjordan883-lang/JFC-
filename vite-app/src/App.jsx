import Header from './components/Header';
import HeroRock from './components/HeroRock';
import Schedule from './components/Schedule';
import Trainers from './components/Trainers';
import GymGallery from './components/GymGallery';
import Footer from './components/Footer';
import Pricing from './components/Pricing';
import { whatsappUrl } from './config/site';
import { usePath } from './router';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import RegisterPage from './pages/RegisterPage';
import PrivateRoute from './auth/PrivateRoute';
import { useTranslation } from './i18n/I18nContext';

function buildBookingMessage(data, t) {
  const lines = [t('booking.hello')];
  if (data?.direction) lines.push(`${t('booking.direction')}: ${data.direction}`);
  if (data?.trainer) lines.push(`${t('booking.trainer')}: ${data.trainer}`);
  if (data?.time) lines.push(`${t('booking.time')}: ${data.time}`);
  return lines.join('\n');
}

function App() {
  const { t } = useTranslation();
  // Открывает WhatsApp с готовым сообщением. data — { direction, trainer, time } или ничего.
  const openBooking = (data) => {
    window.open(whatsappUrl(buildBookingMessage(data, t)), '_blank', 'noopener');
  };

  // Мини-роутер: /admin/login — вход, /register — регистрация, /admin — панель (только админ), остальное — сайт
  const path = usePath();
  if (path === '/admin/login') return <LoginPage />;
  if (path === '/register') return <RegisterPage />;
  if (path.startsWith('/admin')) return <PrivateRoute role="admin"><AdminPage /></PrivateRoute>;

  return (
    <>
      <Header onBook={openBooking} />
      <main>
        <HeroRock onBook={openBooking} />
        <Schedule onBook={openBooking} />
        <Pricing onBook={openBooking} />
        <GymGallery />
        <Trainers onBook={openBooking} />
      </main>
      <Footer />
    </>
  );
}

export default App;
