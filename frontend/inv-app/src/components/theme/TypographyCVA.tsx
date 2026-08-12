import { cva, type VariantProps } from 'class-variance-authority'
import React from 'react'
import {twMerge} from "tailwind-merge"

const typography = cva('', {
  variants: {
    intent: {
      //h1 as Display Title
      displayTitle: ['font-bold', 'text-[48px]', 'text-textBold', 'leading-[57.6px]', 'tracking-[-2%]'],
      //h2 as Large Title
      largeTitle: ['font-bold', 'text-[34px]', 'text-textBold', 'leading-[40.8px]', 'tracking-[-1%]'],
      //h3 as title01
      title01: ['font-bold', 'text-[24px]', 'text-textBold', 'leading-[28.8px]'],
      //h4 as title02
      title02: ['font-bold', 'text-[20px]', 'text-textBold', 'leading-[24px]'],
      //h5 as title03
      title03: ['font-bold', 'text-[18px]', 'text-textBold', 'leading-[21.6px]'],
      //h6 as subtitle01
      subtitle01: ['font-medium', 'text-[16px]', 'text-textRegular', 'leading-[19.2px]'],
      //Subtitle 1 as Subtitle02
      subtitle02: ['font-medium', 'text-[12.8px]', 'text-textRegular', 'leading-[15.36px]', 'tracking-[2%]'],
      //Subtitle 2 as Subtitle03
      subtitle03: ['font-medium', 'text-[12px]', 'tracking-[3%]', 'text-textRegular', 'leading-[14.4px]'],
      //caption as caption
      caption: ['font-normal', 'text-[12px]', 'tracking-[2%]', 'text-textRegular', 'leading-[14.4px]'],
      // Button as button
      button: [
        'font-bold', //paragraph??
        'text-[16px]',
        'normal-case',
        'tracking-button',
        'text-textRegular',
        'leading-[19.2px]',
        'tracking-[1%]',
      ],
      //body1 as Body01
      body01: [
        'font-normal', //paragraph??
        'text-[16px]',
        'text-textRegular',
        'leading-[20.8px]',
      ],
      //body2 as Body02
      body02: [
        'font-normal', //paragraph??
        'text-[14px]',
        'text-textRegular',
        'leading-[16.8px]',
        'tracking-[2%]',
      ],
      //overline as overline
      overline: ['font-medium', 'text-[12px]', 'tracking-[5%]', 'text-textRegular', 'leading-[14.4px]'],
      //labelContained as labelContained
      label: ['font-bold', 'text-[16px]', 'tracking-[1%]', 'text-textRegular', 'leading-[19.2px]'],
    },
  },
})

const elementType = {
  displayTitle: 'h1',
  largeTitle: 'h2',
  title01: 'h3',
  title02: 'h4',
  title03: 'h5',
  subtitle01: 'h6',
  subtitle02: 'p',
  subtitle03: 'p',
  body01: 'p',
  body02: 'p',
  overline: 'span',
  label: 'span',
  button: 'span',
  caption: 'span',
}

export interface TypographyProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof typography> {}

export const Typography: React.FC<TypographyProps> = ({ className, intent, ...props }) => {
  const combinedClassName = twMerge('font-RTBasis', typography({ intent }), className);
  return React.createElement(elementType[intent || 'body01'], { className: typography({ className: combinedClassName }), ...props })

}
