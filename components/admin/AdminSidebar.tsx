"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  MdArticle,
  MdAssignment,
  MdBarChart,
  MdDashboard,
  MdLogout,
  MdMail,
  MdOpenInNew,
  MdQuestionAnswer,
  MdShoppingBag,
  MdStar,
  MdViewColumn,
} from "react-icons/md";
import { createClient } from "@/lib/supabase/client";
import { BrandMark } from "@/components/layout/BrandMark";
import { Alert } from "@/components/ui/alert";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const WORKSPACE_ITEMS = [
  { href: "/admin/dashboard/overview", label: "Overview", Icon: MdDashboard },
  { href: "/admin/dashboard/messages", label: "Messages", Icon: MdMail },
  { href: "/admin/dashboard/requests", label: "Product requests", Icon: MdAssignment },
];

const CONTENT_ITEMS = [
  { href: "/admin/dashboard/content", label: "Page text", Icon: MdArticle },
  { href: "/admin/dashboard/products", label: "Products", Icon: MdShoppingBag },
  { href: "/admin/dashboard/stats", label: "Statistics", Icon: MdBarChart },
  { href: "/admin/dashboard/pillars", label: "Quality pillars", Icon: MdViewColumn },
  { href: "/admin/dashboard/faqs", label: "FAQs", Icon: MdQuestionAnswer },
  { href: "/admin/dashboard/testimonials", label: "Testimonials", Icon: MdStar },
];

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { setOpenMobile } = useSidebar();
  const [signingOut, setSigningOut] = useState(false);
  const [logoutError, setLogoutError] = useState(false);

  const closeMobile = () => setOpenMobile(false);

  const handleLogout = async () => {
    setSigningOut(true);
    setLogoutError(false);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      router.push("/admin/login");
      router.refresh();
    } catch {
      setSigningOut(false);
      setLogoutError(true);
    }
  };

  const renderItem = ({
    href,
    label,
    Icon,
  }: {
    href: string;
    label: string;
    Icon: typeof MdDashboard;
  }) => {
    const active = isActivePath(pathname, href);
    return (
      <SidebarMenuItem key={href}>
        <SidebarMenuButton asChild isActive={active} tooltip={label}>
          <Link
            href={href}
            onClick={closeMobile}
            aria-current={active ? "page" : undefined}
          >
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };

  return (
    <Sidebar collapsible="icon" className="admin-sidebar">
      <SidebarHeader>
        <Link
          href="/admin/dashboard/overview"
          onClick={closeMobile}
          className="flex min-h-11 items-center gap-inset-relaxed rounded-[10px] p-inset-tight text-sidebar-foreground outline-none transition-colors hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d7f6e7] group-data-[collapsible=icon]/sidebar:justify-center"
        >
          <BrandMark size={36} variant="tile" />
          <span className="min-w-0 leading-none group-data-[collapsible=icon]/sidebar:hidden">
            <span className="display-font block text-xl font-semibold tracking-[-0.035em] text-white">
              Sodoh
            </span>
            <span className="mt-inline-tight block text-[10px] font-semibold uppercase tracking-[0.14em] text-sidebar-muted">
              Admin workspace
            </span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{WORKSPACE_ITEMS.map(renderItem)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel>Site content</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{CONTENT_ITEMS.map(renderItem)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        {logoutError && (
          <Alert variant="error" role="alert" className="text-xs">
            Could not sign out. Check your connection and try again.
          </Alert>
        )}
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              type="button"
              onClick={handleLogout}
              disabled={signingOut}
              tooltip="Sign out"
            >
              <MdLogout aria-hidden="true" />
              <span>{signingOut ? "Signing out…" : "Sign out"}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="View public site">
              <Link href="/" onClick={closeMobile}>
                <MdOpenInNew aria-hidden="true" />
                <span>View public site</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <p
          className={cn(
            "px-inset text-[11px] font-medium text-sidebar-muted",
            "group-data-[collapsible=icon]/sidebar:sr-only"
          )}
        >
          Sodoh Nigeria Limited
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
