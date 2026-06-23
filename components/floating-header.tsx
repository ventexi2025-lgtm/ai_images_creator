'use client';

import React from 'react';
import { Grid2x2PlusIcon, MenuIcon, LogOutIcon } from 'lucide-react';
import { Sheet, SheetContent, SheetFooter } from '@/components/sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { createClient } from '@/lib/supabase/client';
import { useRouter, usePathname } from 'next/navigation';
import type { User } from '@supabase/supabase-js';

// 这些路径下不显示导航栏
const HIDDEN_PATHS = ['/sign-in', '/auth/login', '/auth/sign-up', '/auth/forgot-password', '/auth/update-password'];

export function FloatingHeader() {
	const [open, setOpen] = React.useState(false);
	const [user, setUser] = React.useState<User | null>(null);
	const router = useRouter();
	const pathname = usePathname();
	const supabase = createClient();

	React.useEffect(() => {
		// Check current session on mount
		supabase.auth.getSession().then(({ data: { session } }) => {
			setUser(session?.user ?? null);
		});

		// Listen for auth state changes
		const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
			setUser(session?.user ?? null);
		});

		return () => subscription.unsubscribe();
	}, []);

	const handleLogout = async () => {
		await supabase.auth.signOut();
		router.push('/');
	};

	// 在登录/注册等认证页面隐藏导航栏（必须在所有 hooks 之后调用）
	if (HIDDEN_PATHS.includes(pathname)) {
		return null;
	}

	const links = [
		{
			label: '首页',
			href: '/',
		},
		{
			label: '关于',
			href: '/about',
		},
		{
			label: '支持',
			href: '/support',
		},
	];

	return (
		<header
			className={cn(
				'sticky top-5 z-50',
				'mx-auto w-full max-w-3xl rounded-lg border shadow',
				'bg-background/95 supports-[backdrop-filter]:bg-background/80 backdrop-blur-lg',
			)}
		>
			<nav className="mx-auto flex items-center justify-between p-1.5">
				<div className="hover:bg-accent flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 duration-100">
					<Grid2x2PlusIcon className="size-5" />
					<p className="font-mono text-base font-bold">Asme</p>
				</div>
				<div className="hidden items-center gap-1 lg:flex">
					{links.map((link) => (
						<a
							key={link.label}
							className={buttonVariants({ variant: 'ghost', size: 'sm' })}
							href={link.href}
						>
							{link.label}
						</a>
					))}
				</div>
				<div className="flex items-center gap-2">
					{user ? (
						<Button size="sm" variant="ghost" onClick={handleLogout}>
							<LogOutIcon className="size-4" />
							<span className="hidden sm:inline ml-1.5">退出</span>
						</Button>
					) : (
						<a href="/sign-in">
							<Button size="sm">登录</Button>
						</a>
					)}
					<Sheet open={open} onOpenChange={setOpen}>
						<Button
							size="icon"
							variant="outline"
							onClick={() => setOpen(!open)}
							className="lg:hidden"
						>
							<MenuIcon className="size-4" />
						</Button>
						<SheetContent
							className="bg-background/95 supports-[backdrop-filter]:bg-background/80 gap-0 backdrop-blur-lg"
							showClose={false}
							side="left"
						>
							<div className="grid gap-y-2 overflow-y-auto px-4 pt-12 pb-5">
								{links.map((link) => (
									<a
										key={link.label}
										className={buttonVariants({
											variant: 'ghost',
											className: 'justify-start',
										})}
										href={link.href}
									>
										{link.label}
									</a>
								))}
							</div>
							<SheetFooter>
								{user ? (
									<Button className="w-full" variant="outline" onClick={handleLogout}>
										退出登录
									</Button>
								) : (
									<a href="/sign-in">
										<Button className="w-full">登录</Button>
									</a>
								)}
							</SheetFooter>
						</SheetContent>
					</Sheet>
				</div>
			</nav>
		</header>
	);
}
