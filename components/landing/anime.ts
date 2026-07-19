'use client';

import { animate, stagger, easings, createTimeline } from 'animejs';

export const anime = animate;
export const animeStagger = stagger;
export const easeOutExpo = easings.eases.outExpo;
export const easeInOutQuad = easings.eases.inOutQuad;
export const cubicBezier = easings.cubicBezier(0.22, 1, 0.36, 1);
export { easings, createTimeline };
