import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Bell, ChevronDown, CirclePlus, MessageSquare, Plus, Star } from 'lucide-react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { menuConfig, menuItems, type MenuLinkItem } from '../app/menu';
import { ModeToggle } from '../components/mode-toggle';
import { Button } from '../components/ui/button';
import { Dropdown } from '../components/ui/dropdown';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../components/ui/tooltip';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '../components/ui/navigation-menu';
import { dashboardService } from '../services/dashboard.service';
import { useAuth } from '../hooks/useAuth';
import { useFavorites } from '../hooks/useFavorites';
import { useSidebar } from '../hooks/useSidebar';
import { cn } from '../lib/utils';

const navTriggerBase =
  'inline-flex h-auto items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.85rem] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40';
const navTriggerState =
  'text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:font-bold data-[state=open]:bg-primary data-[state=open]:text-primary-foreground data-[state=open]:font-bold dark:text-foreground/80 dark:hover:bg-white/5 dark:hover:text-white dark:data-[state=open]:bg-white/10 dark:data-[state=open]:text-white';
const navTriggerActive =
  'bg-primary text-primary-foreground dark:bg-white/10 dark:text-foreground';
const navTriggerOpen = 'font-bold text-primary-foreground dark:text-white';
const navItemBase =
  'group flex items-start gap-3 rounded-xl border border-transparent p-3 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40';
const navItemHover =
  'hover:border-border/40 hover:bg-secondary/60 dark:hover:border-white/10 dark:hover:bg-white/5';

const menuIconBase =
  'flex h-9 w-9 items-center justify-center rounded-lg border border-border/40 bg-secondary/70 text-muted-foreground transition group-hover:text-foreground dark:border-white/10 dark:bg-white/5 dark:text-foreground/70';
const favoriteRowBase =
  'group flex items-center gap-2 rounded-lg px-2.5 py-2 transition';
const favoriteRowHover = 'hover:bg-secondary/60 dark:hover:bg-white/5';
const favoriteLinkBase = 'flex flex-1 items-start gap-3';
const favoriteIconBase =
  'flex h-8 w-8 items-center justify-center rounded-md border border-border/40 bg-secondary/70 text-muted-foreground transition group-hover:text-foreground dark:border-white/10 dark:bg-white/5 dark:text-foreground/70';
const actionButtonBase =
  'inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition hover:bg-secondary/60 hover:text-foreground dark:hover:bg-white/5';

type MenuLinkProps = {
  item: MenuLinkItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onCreate: (href: string) => void;
  onNavigate: () => void;
};

function MenuLink({
  item,
  isFavorite,
  onToggleFavorite,
  onCreate,
  onNavigate,
}: MenuLinkProps) {
  const Icon = item.icon;
  const showFavorite = item.favoritable;
  const showCreate = Boolean(item.creatable && item.createHref);

  const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    onToggleFavorite(item.id);
  };

  const handleCreate = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (item.createHref) {
      onCreate(item.createHref);
    }
  };

  return (
    <NavigationMenuLink asChild>
      <Link
        to={item.href}
        className={cn(navItemBase, navItemHover, 'w-full')}
        onClick={onNavigate}
      >
        <span className="flex min-w-0 flex-1 items-start gap-3">
          <span className={menuIconBase}>
            <Icon className="h-4 w-4" />
          </span>
          <span className="min-w-0 space-y-1">
            <span className="block text-sm font-semibold text-foreground">
              {item.title}
            </span>
            <span className="block text-xs text-muted-foreground">
              {item.description}
            </span>
          </span>
        </span>
        {showFavorite || showCreate ? (
          <span className="flex items-center gap-1 self-start pt-0.5">
            {showFavorite ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className={actionButtonBase}
                    onClick={handleToggle}
                    aria-label="Favoritar"
                    aria-pressed={isFavorite}
                  >
                    <Star
                      className={cn(
                        'h-4 w-4',
                        isFavorite ? 'text-foreground' : 'text-muted-foreground'
                      )}
                      fill={isFavorite ? 'currentColor' : 'none'}
                    />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Favoritar</TooltipContent>
              </Tooltip>
            ) : null}
            {showCreate ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className={actionButtonBase}
                    onClick={handleCreate}
                    aria-label="Criar novo"
                  >
                    <CirclePlus className="h-4 w-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Criar novo</TooltipContent>
              </Tooltip>
            ) : null}
          </span>
        ) : null}
      </Link>
    </NavigationMenuLink>
  );
}

type FavoriteRowProps = {
  item: MenuLinkItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onCreate: (href: string) => void;
  onNavigate: () => void;
};

function FavoriteRow({
  item,
  isFavorite,
  onToggleFavorite,
  onCreate,
  onNavigate,
}: FavoriteRowProps) {
  const Icon = item.icon;

  const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    onToggleFavorite(item.id);
  };

  const handleCreate = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (item.createHref) {
      onCreate(item.createHref);
    }
  };

  return (
    <li className={cn(favoriteRowBase, favoriteRowHover)}>
      <NavigationMenuLink asChild>
        <Link to={item.href} className={favoriteLinkBase} onClick={onNavigate}>
          <span className={favoriteIconBase}>
            <Icon className="h-4 w-4" />
          </span>
          <span className="space-y-0.5">
            <span className="block text-sm font-medium text-foreground">
              {item.title}
            </span>
            <span className="block text-xs text-muted-foreground">
              {item.description}
            </span>
          </span>
        </Link>
      </NavigationMenuLink>
      <div className="flex items-center gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              className={actionButtonBase}
              onClick={handleToggle}
              aria-label="Favoritar"
              aria-pressed={isFavorite}
            >
              <Star
                className={cn(
                  'h-4 w-4',
                  isFavorite ? 'text-foreground' : 'text-muted-foreground'
                )}
                fill={isFavorite ? 'currentColor' : 'none'}
              />
            </button>
          </TooltipTrigger>
          <TooltipContent>Favoritar</TooltipContent>
        </Tooltip>
        {item.creatable && item.createHref ? (
          <Tooltip>
            <TooltipTrigger asChild>
            <button
              type="button"
              className={actionButtonBase}
              onClick={handleCreate}
              aria-label="Criar novo"
            >
              <CirclePlus className="h-4 w-4" />
            </button>
            </TooltipTrigger>
            <TooltipContent>Criar novo</TooltipContent>
          </Tooltip>
        ) : null}
      </div>
    </li>
  );
}

export function AppLayout() {
  const createActions = dashboardService.getCreateActions();
  const { user } = useAuth();
  const { isOpen } = useSidebar();
  const location = useLocation();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [favoritesValue, setFavoritesValue] = useState('');
  const [menuValue, setMenuValue] = useState('');
  const closeTimeoutRef = useRef<number | null>(null);
  const favoritesKey = 'Favoritos';
  const navGroups = menuConfig.filter((group) => group.label !== 'Inicio');
  const favoritableItems = menuItems.filter((item) => item.favoritable);
  const favoriteItems = favoritableItems.filter((item) => isFavorite(item.id));

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = window.setTimeout(() => {
      setFavoritesValue('');
      setMenuValue('');
    }, 200);
  };

  const openFavorites = () => {
    clearCloseTimeout();
    setFavoritesValue(favoritesKey);
    setMenuValue('');
  };

  const openMenu = (value: string) => {
    clearCloseTimeout();
    setMenuValue(value);
    setFavoritesValue('');
  };

  const closeMenus = () => {
    clearCloseTimeout();
    setFavoritesValue('');
    setMenuValue('');
  };

  const handleFavoriteCreate = (href: string) => {
    closeMenus();
    navigate(href);
  };

  const isActivePath = (paths: string[]) =>
    paths.some((path) =>
      location.pathname === path || location.pathname.startsWith(`${path}/`)
    );

  useEffect(() => {
    return () => {
      clearCloseTimeout();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed top-0 z-50 w-full overflow-visible border-b border-border/60 bg-background/90 backdrop-blur-sm dark:border-white/5 dark:bg-[#080e0f]/80 dark:backdrop-blur-lg">
        <div className="mx-auto flex w-full max-w-[1280px] items-center gap-4 px-8 py-1.5">
          <div className="flex flex-shrink-0 items-center">
            <Link
              to="/"
              className="font-display text-base font-semibold tracking-[0.04em] text-foreground"
              aria-label="Ir para o dashboard"
            >
              Topflex ERP
            </Link>
          </div>

          <nav
            className="flex flex-1 items-center overflow-visible whitespace-nowrap"
            aria-label="Menu global"
          >
            <div className="flex w-full items-center gap-1.5">
              <TooltipProvider delayDuration={150}>
              <NavigationMenu
                className="flex-none justify-start overflow-visible"
                value={favoritesValue}
                onValueChange={(value) => {
                  setFavoritesValue(value);
                  if (value) {
                    setMenuValue('');
                  }
                }}
                onMouseEnter={clearCloseTimeout}
                onMouseLeave={scheduleClose}
              >
                <NavigationMenuList className="flex items-center gap-1.5">
                  <NavigationMenuItem
                    value={favoritesKey}
                    onMouseEnter={openFavorites}
                    onMouseLeave={scheduleClose}
                  >
                    <NavigationMenuTrigger
                      className={cn(
                        navTriggerBase,
                        navTriggerState,
                        favoritesValue === favoritesKey && navTriggerOpen
                      )}
                    >
                      <Star className="h-3.5 w-3.5" />
                      <span className="sr-only">Favoritos</span>
                    </NavigationMenuTrigger>
                    <NavigationMenuContent
                      className="p-0 md:absolute md:left-0 md:top-0 md:z-[60] md:w-[400px]"
                      onMouseEnter={clearCloseTimeout}
                      onMouseLeave={scheduleClose}
                    >
                      {favoriteItems.length > 0 ? (
                        <ul className="grid gap-1 p-2">
                          {favoriteItems.map((item) => (
                            <FavoriteRow
                              key={item.id}
                              item={item}
                              isFavorite={isFavorite(item.id)}
                              onToggleFavorite={toggleFavorite}
                              onCreate={handleFavoriteCreate}
                              onNavigate={closeMenus}
                            />
                          ))}
                        </ul>
                      ) : (
                        <div className="p-3 text-xs text-muted-foreground">
                          Nenhum favorito ainda
                        </div>
                      )}
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              <NavigationMenu
                className="flex-1 justify-start overflow-visible"
                value={menuValue}
                onValueChange={(value) => {
                  setMenuValue(value);
                  if (value) {
                    setFavoritesValue('');
                  }
                }}
                onMouseEnter={clearCloseTimeout}
                onMouseLeave={scheduleClose}
              >
                <NavigationMenuList className="flex w-max items-center gap-1.5">
                  {navGroups.map((group) => {
                    const sectionPaths = (group.sections ?? []).flatMap((section) =>
                      section.items.map((item) => item.href)
                    );
                    const groupPaths = group.href ? [group.href, ...sectionPaths] : sectionPaths;
                    const isActive = isActivePath(groupPaths);
                    const sectionCount = group.sections?.length ?? 0;
                    const hasSections = sectionCount > 0;
                    const columnCount = sectionCount > 0 ? sectionCount : 1;
                    const gridClass =
                      columnCount === 1
                        ? 'md:grid-cols-1'
                        : columnCount === 2
                          ? 'md:grid-cols-2'
                          : 'md:grid-cols-3';
                    const widthClass =
                      columnCount === 1
                        ? 'md:w-[360px]'
                        : columnCount === 2
                          ? 'md:w-[640px]'
                          : 'md:w-[760px]';
                    const menuKey = group.label;
                    const showDropdown = hasSections;
                    const isOpen = menuValue === menuKey;

                    if (!showDropdown && group.href) {
                      return (
                        <NavigationMenuItem
                          key={group.label}
                          onMouseEnter={closeMenus}
                          onFocus={closeMenus}
                        >
                          <NavigationMenuLink asChild>
                            <Link
                              to={group.href}
                              className={cn(
                                navTriggerBase,
                                navTriggerState,
                                isActive && navTriggerActive
                              )}
                            >
                              {group.label}
                            </Link>
                          </NavigationMenuLink>
                        </NavigationMenuItem>
                      );
                    }

                    return (
                      <NavigationMenuItem
                        key={group.label}
                        value={menuKey}
                        onMouseEnter={() => openMenu(menuKey)}
                        onMouseLeave={scheduleClose}
                      >
                        <NavigationMenuTrigger
                          className={cn(
                            navTriggerBase,
                            navTriggerState,
                            isActive && navTriggerActive,
                            isOpen && navTriggerOpen
                          )}
                        >
                          {group.label}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent
                          className={cn(
                            'p-0 md:absolute md:left-0 md:top-0 md:z-[60]',
                            widthClass
                          )}
                          onMouseEnter={clearCloseTimeout}
                          onMouseLeave={scheduleClose}
                        >
                          <div className={cn('grid gap-4 p-4', gridClass)}>
                            {group.sections?.map((section) => (
                              <div className="flex flex-col gap-2" key={section.title}>
                                <div className="px-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                  {section.title}
                                </div>
                                <ul className="grid gap-2">
                                  {section.items.map((item) => (
                                    <li key={item.href}>
                                      <MenuLink
                                        item={item}
                                        isFavorite={isFavorite(item.id)}
                                        onToggleFavorite={toggleFavorite}
                                        onCreate={handleFavoriteCreate}
                                        onNavigate={closeMenus}
                                      />
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    );
                  })}
                </NavigationMenuList>
              </NavigationMenu>
              </TooltipProvider>
            </div>
          </nav>

          <div className="flex flex-shrink-0 items-center gap-2">
            <Dropdown
              align="right"
              summary={
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>+ Criar</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </>
              }
              summaryClassName="flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[0.8rem] font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 hover:shadow-md dark:bg-transparent dark:bg-gradient-to-br dark:from-accent dark:to-accent/70 dark:shadow-[0_10px_26px_rgba(32,214,199,0.22)] dark:hover:shadow-[0_12px_30px_rgba(32,214,199,0.3)]"
              menuClassName="absolute top-full mt-2 grid min-w-[220px] gap-1 rounded-2xl border border-border/40 bg-background/95 p-2 shadow-sm backdrop-blur-none dark:border-border/30 dark:shadow-card dark:backdrop-blur-xl"
            >
              {createActions.map((action) => (
                <button
                  type="button"
                  key={action}
                  className="rounded-xl bg-secondary/60 px-3 py-2 text-left text-sm text-foreground/90 transition hover:bg-accent/15"
                >
                  {action}
                </button>
              ))}
            </Dropdown>

            <ModeToggle />

            <Button
              size="icon"
              variant="outline"
              className="relative h-9 w-9 rounded-lg border-border/40 bg-card hover:border-border/60 hover:shadow-md dark:border-border/20 dark:bg-card/70 dark:hover:border-accent/40 dark:hover:shadow-glow"
              aria-label="Notificacoes"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-destructive px-1 text-[0.65rem] font-bold text-destructive-foreground">
                4
              </span>
            </Button>

            <Button
              size="icon"
              variant="outline"
              className="relative h-9 w-9 rounded-lg border-border/40 bg-card hover:border-border/60 hover:shadow-md dark:border-border/20 dark:bg-card/70 dark:hover:border-accent/40 dark:hover:shadow-glow"
              aria-label="Mensagens"
            >
              <MessageSquare className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-destructive px-1 text-[0.65rem] font-bold text-destructive-foreground">
                2
              </span>
            </Button>

            <Dropdown
              align="right"
              summary={
                <>
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-accent to-accent/60 text-xs font-semibold text-primary-foreground">
                    {user?.initials ?? 'CL'}
                  </div>
                  <ChevronDown className="h-3.5 w-3.5" />
                </>
              }
              summaryClassName="flex items-center gap-1.5 rounded-full border border-border/40 bg-card p-1 pr-2 text-xs transition hover:border-border/60 dark:border-border/20 dark:bg-card/70 dark:hover:border-accent/40"
              menuClassName="absolute top-full mt-2 grid min-w-[180px] gap-1 rounded-2xl border border-border/40 bg-background/95 p-2 shadow-sm backdrop-blur-none dark:border-border/30 dark:shadow-card dark:backdrop-blur-xl"
            >
              <button
                type="button"
                className="rounded-xl bg-secondary/60 px-3 py-2 text-left text-sm text-foreground/90 transition hover:bg-accent/15"
              >
                Perfil
              </button>
              <button
                type="button"
                className="rounded-xl bg-secondary/60 px-3 py-2 text-left text-sm text-foreground/90 transition hover:bg-accent/15"
              >
                Configuracoes
              </button>
              <button
                type="button"
                className="rounded-xl bg-secondary/60 px-3 py-2 text-left text-sm text-foreground/90 transition hover:bg-accent/15"
              >
                Sair
              </button>
            </Dropdown>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className={`${isOpen ? 'block' : 'hidden'} w-64`} aria-hidden={!isOpen} />
        <main className="flex-1 pb-16 pt-36 lg:pt-28">
          <div className="mx-auto w-full max-w-[1280px] px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
