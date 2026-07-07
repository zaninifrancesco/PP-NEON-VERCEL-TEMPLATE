import { DashboardInvoices } from "@/components/dashboard-invoices";
import { SalesChart } from "@/components/charts/sales-chart";
import { DashboardStats } from "@/components/stats";

export function Dashboard({ name }: { name?: string | null }) {
	return (
		<div className="flex flex-1 flex-col gap-6 py-6">
			<div className="flex flex-col gap-1">
				<h1 className="font-semibold text-xl leading-tight">
					Bentornato{name ? `, ${name}` : ""}!
				</h1>
				<p className="text-base text-muted-foreground">
					Dati di esempio: sostituiscili con i tuoi.
				</p>
			</div>
			<div className="rounded-lg overflow-hidden border">
				<div className="grid grid-cols-1 gap-px bg-border lg:grid-cols-3">
					<DashboardStats />
					<SalesChart />
					<DashboardInvoices />
				</div>
			</div>
		</div>
	);
}
