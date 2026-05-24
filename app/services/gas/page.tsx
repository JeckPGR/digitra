import { ServiceDetailContent } from "../../components/service-detail-content";

export const metadata = {
  title: "GAS Web Business Application - Digitra",
  description:
    "GAS Web Business Application Digitra untuk sistem operasional custom, tracking, approval, dashboard, reporting, workflow automation, dan proses manual maupun digital.",
  alternates: {
    canonical: "/services/gas",
  },
};

export default function GasServicePage() {
  return <ServiceDetailContent kind="gas" />;
}
