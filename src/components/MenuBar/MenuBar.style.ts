import styled from 'styled-components';
import { ThemeColor } from '../../types';

type StyledMenuBarProps = {
  $color: ThemeColor;
};

export const StyledMenuBar = styled.div<StyledMenuBarProps>`
  display: flex;
  align-items: center;
  background-color: ${(props) => props.theme?.colors?.[props.$color] || '#3b82f6'};
  padding: ${(props) => props.theme?.spacing?.md || '1rem'};
  border-bottom: 1px solid ${(props) => props.theme?.colors?.subtle || '#b3a7b7'};
  justify-content: space-between;
  position: relative;
  z-index: 1000;
`;

export const MenuItem = styled.a<{ 
  $hasChildren?: boolean; 
  $isActive?: boolean; 
  $isSubmenu?: boolean;
  disabled?: boolean;
}>`
  color: ${(props) => {
    if (props.disabled) return props.theme?.colors?.text?.tertiary || '#9ca3af';
    return props.theme?.colors?.dark || '#1f2937';
  }};
  margin: 0 ${(props) => props.theme?.spacing?.sm || '0.5rem'};
  text-decoration: none;
  font-size: ${(props) => props.theme?.fontSizes?.default || '1rem'};
  cursor: ${(props) => props.disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: ${props => props.theme?.spacing?.xs || '0.25rem'};
  padding: ${props => props.$isSubmenu ? `${props.theme?.spacing?.xs || '0.25rem'} ${props.theme?.spacing?.sm || '0.5rem'}` : '0'};
  border-radius: ${props => props.$isSubmenu ? props.theme?.borderRadius?.sm || '4px' : '0'};
  background-color: ${props => props.$isActive ? props.theme?.colors?.background?.secondary || '#f3f4f6' : 'transparent'};
  opacity: ${props => props.disabled ? 0.5 : 1};

  &:hover:not([disabled]) {
    text-decoration: underline;
    background-color: ${props => props.$isSubmenu ? props.theme?.colors?.background?.secondary || '#f3f4f6' : 'transparent'};
  }

  &:focus {
    outline: 2px solid ${(props) => props.theme?.colors?.primary || '#3b82f6'};
    outline-offset: 2px;
    border-radius: ${props => props.theme?.borderRadius?.sm || '4px'};
  }

  @media (max-width: 768px) {
    font-size: ${(props) => props.theme?.fontSizes?.sm || '0.875rem'};
    margin: 0;
    padding: ${props => props.theme?.spacing?.sm || '0.5rem'};
    width: 100%;
    justify-content: space-between;
  }
`;

export const HamburgerIcon = styled.button`
  cursor: pointer;
  font-size: 1.5rem;
  display: none;
  background: none;
  border: none;
  color: ${(props) => props.theme?.colors?.dark || '#1f2937'};
  padding: ${(props) => props.theme?.spacing?.xs || '0.25rem'};
  border-radius: ${(props) => props.theme?.borderRadius?.sm || '4px'};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${(props) => props.theme?.colors?.background?.secondary || '#f3f4f6'};
  }

  &:focus {
    outline: 2px solid ${(props) => props.theme?.colors?.primary || '#3b82f6'};
    outline-offset: 2px;
  }

  @media (max-width: 768px) {
    display: block;
  }
`;

export const IconImage = styled.img`
  width: 40px;
  height: 40px;
  margin-right: ${(props) => props.theme?.spacing?.md || '1rem'};
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    width: 30px;
    height: 30px;
  }
`;

export const MobileMenu = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background-color: ${(props) => props.theme?.colors?.background?.primary || '#ffffff'};
  border-bottom: 1px solid ${(props) => props.theme?.colors?.border?.light || '#e5e7eb'};
  box-shadow: ${(props) => props.theme?.shadows?.lg || '0 10px 15px -3px rgba(0, 0, 0, 0.1)'};
  z-index: 1001;
  padding: ${(props) => props.theme?.spacing?.md || '1rem'};
  margin-top: ${(props) => props.theme?.spacing?.xl || '4rem'};

  nav ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: ${(props) => props.theme?.spacing?.xs || '0.25rem'};
  }

  nav ul ul {
    margin-left: ${(props) => props.theme?.spacing?.md || '1rem'};
    margin-top: ${(props) => props.theme?.spacing?.xs || '0.25rem'};
    border-left: 2px solid ${(props) => props.theme?.colors?.border?.light || '#e5e7eb'};
    padding-left: ${(props) => props.theme?.spacing?.sm || '0.5rem'};
  }

  @media (min-width: 769px) {
    display: none;
  }
`;

export const MobileMenuOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;

  @media (min-width: 769px) {
    display: none;
  }
`;
