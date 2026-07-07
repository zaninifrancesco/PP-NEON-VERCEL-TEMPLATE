import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { AppBreadcrumbs } from "@/components/app-breadcrumbs";
import { navLinks } from "@/components/app-shared";

const activeItem = navLinks.find((item) => item.isActive);

export function AppHeader() {
	return (
		<header
			className={cn(
				"sticky top-0 z-50 flex h-14 shrink-0 items-center gap-2 bg-background px-4 md:px-6"
			)}
		>
			<SidebarTrigger className="md:hidden" />
			<Separator
				className="mr-2 data-[orientation=vertical]:h-4 md:hidden"
				orientation="vertical"
			/>
			<AppBreadcrumbs page={activeItem} />
		</header>
	);
}
