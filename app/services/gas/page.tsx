import { ServiceDetailContent } from "../../components/service-detail-content";

export const metadata = {
  title: "Spesialis Efisiensi AI & Aplikasi Web GAS Keamanan Tingkat Tinggi - Digitra",
  description:
    "Penempatan spesialis paham AI untuk efisiensi bisnis & solusi AI-oriented, didukung sistem Google Apps Script (GAS) versi keamanan tingkat tinggi: 100% data milik klien, RBAC, dan audit log.",
  alternates: {
    canonical: "/services/gas",
  },
};

export default function GasServicePage() {
  return <ServiceDetailContent kind="gas" />;
}
