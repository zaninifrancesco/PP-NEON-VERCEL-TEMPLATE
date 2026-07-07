"use client";

import {
	Avatar,
	AvatarFallback,
} from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@/components/ui/sidebar";
import { ChevronsUpDownIcon, LogOutIcon } from "lucide-react";
import { logout } from "@/lib/actions";

export type NavUserInfo = {
	name: string;
	email: string;
};

export function NavUser({ user }: { user: NavUserInfo }) {
	const { isMobile } = useSidebar();

	return (
		<SidebarMenu className="border-t p-2">
			<SidebarMenuItem>
				<DropdownMenu>
					<DropdownMenuTrigger
						render={<SidebarMenuButton className="text-muted-foreground" />}
					>
						<Avatar className="size-5">
							<AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
						</Avatar>
						<span className="min-w-0 truncate font-medium text-sm">
							{user.name}
						</span>
						<ChevronsUpDownIcon className="ml-auto size-3!" />
					</DropdownMenuTrigger>
					<DropdownMenuContent
						align="end"
						className="min-w-48"
						side={isMobile ? "bottom" : "right"}
						sideOffset={4}
					>
						<DropdownMenuItem
							variant="destructive"
							onClick={() => {
								void logout();
							}}
						>
							<LogOutIcon />
							Esci
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</SidebarMenuItem>
		</SidebarMenu>
	);
}
