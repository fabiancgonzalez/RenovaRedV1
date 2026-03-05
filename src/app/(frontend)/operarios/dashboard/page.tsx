"use client";

import Footer from "@/components/Footer";
import RootLayout from "@/components/layouts/RootLayout";
import Navbar from "@/components/Navbar";
import ProfileSection from "@/components/pages/operarios/profile";
import { withAuth } from "@/hoc/withAuth";

export default withAuth(DashboardoperariosPage, undefined, ["operarios"]);

function DashboardoperariosPage() {
  return (
    <RootLayout header={<Navbar />} footer={<Footer />}>
      <ProfileSection />
    </RootLayout>
  );
}
