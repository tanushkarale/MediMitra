import StatsBar from '../components/dashboard/StatsBar';
import QuickActions from '../components/dashboard/QuickActions';
import RemindersSection from '../components/dashboard/RemindersSection';
import MedicinesSection from '../components/dashboard/MedicinesSection';
import FamilySection from '../components/dashboard/FamilySection';
import SampleDataBanner from '../components/common/SampleDataBanner';

export default function DashboardPage() {
  return (
    <main
      id="dashboard-page"
      className="max-w-5xl mx-auto px-4 pt-4 pb-28 space-y-6 animate-fade-in"
    >
      {/* Sample data disclaimer */}
      <SampleDataBanner />

      {/* Stats overview */}
      <StatsBar />

      {/* Quick actions */}
      <QuickActions />

      {/* Today's reminders */}
      <RemindersSection />

      {/* My medicines */}
      <MedicinesSection />

      {/* Family profiles */}
      <FamilySection />
    </main>
  );
}
