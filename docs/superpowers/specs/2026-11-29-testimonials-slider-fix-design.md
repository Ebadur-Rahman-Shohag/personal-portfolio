# Testimonials Slider Harden Fix

**Date:** 2026-11-29  
**Status:** Approved — implement recommended approach

## Problem

Kind Words autoplay intermittently stops in production because:

1. Hover pause sticks on touch (compatibility `mouseenter` without `mouseleave`).
2. Expanding “Read more” then changing page leaves `expandedCount > 0`, so autoplay never resumes.
3. Infinite-loop clone snap depends on a fragile single-`rAF` transition re-enable; background tabs break it.

## Approach

Harden the existing custom carousel (no library). Keep dots + autoplay.

## Behavior

| Concern | Behavior |
|---------|----------|
| Hover pause | Only when `(hover: hover) and (pointer: fine)` |
| Expanded pause | Still pauses while a quote is expanded on the **active** page |
| Page change | Inactive pages force-collapse expanded cards and clear parent pause count |
| Tab hidden | Still pauses; on resume, clear sticky hover and heal snap state |
| Loop snap | Disable transition → set index 0 → double-`rAF` (+ short timeout backup) before re-enable |
| Heal | If on clone, snap once; otherwise only re-enable transitions + reset autoplay |
| Stuck clone on autoplay tick | Snap, then advance to page 1 after transitions are re-enabled |

## Out of scope

- Embla/Swiper migration
- Adding prev/next arrows
- Removing expanded-quote pause
