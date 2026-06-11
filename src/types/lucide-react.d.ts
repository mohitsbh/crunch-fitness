declare module 'lucide-react' {
  import { FC, SVGProps } from 'react'
  export interface IconProps extends SVGProps<SVGSVGElement> {
    size?: number | string
  }
  export type Icon = FC<IconProps>
  export const Menu: Icon
  export const X: Icon
  export const ChevronDown: Icon
  export const MapPin: Icon
  export const Phone: Icon
  export const Mail: Icon
  export const Clock: Icon
  export const Send: Icon
  export const Check: Icon
  export const Minus: Icon
  export const ArrowUpRight: Icon
  export const Building2: Icon
  export const Newspaper: Icon
  export const Briefcase: Icon
  export const Shield: Icon
  export const Dumbbell: Icon
  export const Heart: Icon
  export const Zap: Icon
  export const Sparkles: Icon
  export const Users: Icon
  export const Shirt: Icon
  export const Eye: Icon
  export const EyeOff: Icon
  export const CreditCard: Icon
  export const Calendar: Icon
  export const Award: Icon
  export const Star: Icon
  export const Sun: Icon
}
