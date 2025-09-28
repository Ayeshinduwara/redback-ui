import { FC, useState, useRef, useEffect } from 'react';
import { StyledMenuBar, MenuItem, HamburgerIcon, IconImage, MobileMenu, MobileMenuOverlay } from './MenuBar.style';
import { ThemeColor } from '../../types';

type MenuBarItem = {
  label: string;
  link: string;
  onClick?: () => void;
  disabled?: boolean;
  children?: MenuBarItem[];
};

type MenuBarProps = {
  items: MenuBarItem[];
  color?: ThemeColor;
  logo?: string;
  logoAlt?: string;
  onLogoClick?: () => void;
  className?: string;
  'data-testid'?: string;
};

export const MenuBar: FC<MenuBarProps> = ({ 
  items, 
  color = 'primary',
  logo = "/icon.svg",
  logoAlt = "Menu Icon",
  onLogoClick,
  className,
  'data-testid': dataTestId = 'MenuBar'
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node) &&
          hamburgerRef.current && !hamburgerRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
        setActiveSubmenu(null);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isMobileMenuOpen]);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setActiveSubmenu(null);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setActiveSubmenu(null);
  };

  const handleItemClick = (item: MenuBarItem) => {
    if (item.children) {
      setActiveSubmenu(activeSubmenu === item.label ? null : item.label);
    } else {
      item.onClick?.();
      setIsMobileMenuOpen(false);
      setActiveSubmenu(null);
    }
  };

  const renderMenuItem = (item: MenuBarItem, index: number, isMobile = false) => (
    <li key={index}>
      <MenuItem 
        href={item.link} 
        onClick={() => handleItemClick(item)}
        disabled={item.disabled}
        $hasChildren={!!item.children}
        $isActive={activeSubmenu === item.label}
        data-testid={`menu-item-${index}`}
      >
        {item.label}
        {item.children && <span aria-hidden="true">▼</span>}
      </MenuItem>
      {item.children && isMobile && activeSubmenu === item.label && (
        <ul>
          {item.children.map((child, childIndex) => (
            <li key={childIndex}>
              <MenuItem 
                href={child.link} 
                onClick={() => handleItemClick(child)}
                disabled={child.disabled}
                $isSubmenu
                data-testid={`submenu-item-${index}-${childIndex}`}
              >
                {child.label}
              </MenuItem>
            </li>
          ))}
        </ul>
      )}
    </li>
  );

  return (
    <>
      <StyledMenuBar $color={color} className={className} data-testid={dataTestId}>
        <IconImage 
          src={logo} 
          alt={logoAlt} 
          onClick={onLogoClick}
          style={{ cursor: onLogoClick ? 'pointer' : 'default' }}
        />

        <HamburgerIcon 
          ref={hamburgerRef}
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          data-testid="hamburger-menu"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </HamburgerIcon>

        <nav>
          <ul>
            {items.map((item, index) => renderMenuItem(item, index))}
          </ul>
        </nav>
      </StyledMenuBar>

      {isMobileMenuOpen && (
        <>
          <MobileMenuOverlay />
          <MobileMenu ref={mobileMenuRef} data-testid="mobile-menu">
            <nav>
              <ul>
                {items.map((item, index) => renderMenuItem(item, index, true))}
              </ul>
            </nav>
          </MobileMenu>
        </>
      )}
    </>
  );
};

export default MenuBar;
