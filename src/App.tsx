import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StatsSection } from './components/StatsSection';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { TeamSection } from './components/TeamSection';
import { ClinicSpacesSection } from './components/ClinicSpacesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { BookingSection } from './components/BookingSection';
import { FooterSection } from './components/FooterSection';

export default function App() {
  const [bookingServiceId, setBookingServiceId] = useState<string>('ortodoncia');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForBooking = (bookingOptionId: string) => {
    setBookingServiceId(bookingOptionId);
    scrollToSection('contacto');
  };

  return (
    <div className="min-h-screen bg-[#FBF9F6] text-[#23272A]">
      <Header onNavigateSection={scrollToSection} />
      <main>
        <HeroSection
          onScheduleClick={() => scrollToSection('contacto')}
          onScrollToServices={() => scrollToSection('servicios')}
        />
        <StatsSection />
        <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
        <BeforeAfterSection />
        <TeamSection />
        <ClinicSpacesSection />
        <ReviewsSection />
        <BookingSection
          preselectedServiceId={bookingServiceId}
          onSelectServiceId={setBookingServiceId}
        />
      </main>
      <FooterSection
        onNavigateSection={scrollToSection}
        onSelectServiceForBooking={handleSelectServiceForBooking}
      />
    </div>
  );
}
