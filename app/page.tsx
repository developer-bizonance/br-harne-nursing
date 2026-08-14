// app/page.tsx
import Hero from './components/Hero';
import InstitutionDetails from './components/institutiondetails';
import UpcomingEvents from './components/upcomingevents';
import ConductedEvents from './components/conductedevents';
import VideoGallery from './components/ourvideos';
import OurOthersInstitutes from './components/ourotherinstitutes';

export default function Home() {
  return (
    <>
      <Hero />
      <InstitutionDetails />
      <UpcomingEvents />
      <ConductedEvents />
      <VideoGallery />
      <OurOthersInstitutes />
    </>
  );
}