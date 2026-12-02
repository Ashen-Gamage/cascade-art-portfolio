(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/IntroReveal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IntroReveal",
    ()=>IntroReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const frames = [
    {
        src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=82',
        alt: 'Mountain lake beneath a cloudy sky'
    },
    {
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=82',
        alt: 'Sunlit landscape'
    },
    {
        src: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=82',
        alt: 'Rolling green hills at golden hour'
    },
    {
        src: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=82',
        alt: 'Soft morning light across a field'
    }
];
function IntroReveal() {
    _s();
    const [shown, setShown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [settled, setSettled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const heroImageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const handoffRectsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const progressRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const touchY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const finishTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const finish = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "IntroReveal.useCallback[finish]": ()=>{
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                setShown(false);
                return;
            }
            if (finishTimer.current !== null) return;
            progressRef.current = 1;
            setProgress(1);
            finishTimer.current = window.setTimeout({
                "IntroReveal.useCallback[finish]": ()=>{
                    setShown(false);
                    finishTimer.current = null;
                }
            }["IntroReveal.useCallback[finish]"], 140);
        }
    }["IntroReveal.useCallback[finish]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntroReveal.useEffect": ()=>{
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                setSettled(true);
            }
            return ({
                "IntroReveal.useEffect": ()=>{
                    if (finishTimer.current !== null) window.clearTimeout(finishTimer.current);
                }
            })["IntroReveal.useEffect"];
        }
    }["IntroReveal.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntroReveal.useEffect": ()=>{
            const root = document.documentElement;
            root.classList.toggle('intro-complete', !shown);
            return ({
                "IntroReveal.useEffect": ()=>root.classList.remove('intro-complete')
            })["IntroReveal.useEffect"];
        }
    }["IntroReveal.useEffect"], [
        shown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntroReveal.useEffect": ()=>{
            if (!shown) return;
            const previousOverflow = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            return ({
                "IntroReveal.useEffect": ()=>{
                    document.body.style.overflow = previousOverflow;
                }
            })["IntroReveal.useEffect"];
        }
    }["IntroReveal.useEffect"], [
        shown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntroReveal.useEffect": ()=>{
            if (!shown) return;
            const heroImage = document.querySelector('.ca-hero-image');
            const stack = document.querySelector('.intro-reveal-stack');
            if (!heroImage || !stack) return;
            const start = stack.getBoundingClientRect();
            const end = heroImage.getBoundingClientRect();
            heroImageRef.current = heroImage;
            handoffRectsRef.current = {
                start,
                end
            };
            document.documentElement.classList.add('intro-active');
            Object.assign(heroImage.style, {
                position: 'fixed',
                left: `${start.left}px`,
                top: `${start.top}px`,
                width: `${start.width}px`,
                height: `${start.height}px`,
                inset: 'auto',
                zIndex: '30',
                boxShadow: '0 18px 44px rgba(34, 34, 34, .13)'
            });
            const onAnimationEnd = {
                "IntroReveal.useEffect.onAnimationEnd": (event)=>{
                    if (event.animationName === 'intro-card-5') setSettled(true);
                }
            }["IntroReveal.useEffect.onAnimationEnd"];
            heroImage.addEventListener('animationend', onAnimationEnd);
            heroImage.classList.add('intro-hero-arriving');
            return ({
                "IntroReveal.useEffect": ()=>{
                    heroImage.removeEventListener('animationend', onAnimationEnd);
                    heroImage.classList.remove('intro-hero-arriving');
                    heroImage.style.position = '';
                    heroImage.style.left = '';
                    heroImage.style.top = '';
                    heroImage.style.width = '';
                    heroImage.style.height = '';
                    heroImage.style.inset = '';
                    heroImage.style.zIndex = '';
                    heroImage.style.boxShadow = '';
                    heroImageRef.current = null;
                    handoffRectsRef.current = null;
                    document.documentElement.classList.remove('intro-active');
                }
            })["IntroReveal.useEffect"];
        }
    }["IntroReveal.useEffect"], [
        shown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntroReveal.useEffect": ()=>{
            if (!shown || settled) return;
            const fallback = window.setTimeout({
                "IntroReveal.useEffect.fallback": ()=>setSettled(true)
            }["IntroReveal.useEffect.fallback"], 2200);
            return ({
                "IntroReveal.useEffect": ()=>window.clearTimeout(fallback)
            })["IntroReveal.useEffect"];
        }
    }["IntroReveal.useEffect"], [
        shown,
        settled
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntroReveal.useEffect": ()=>{
            if (!shown || !settled) return;
            const advance = {
                "IntroReveal.useEffect.advance": (amount)=>{
                    if (amount <= 0 || progressRef.current >= 1) return;
                    const next = Math.min(1, progressRef.current + amount / 760);
                    progressRef.current = next;
                    setProgress(next);
                    if (next === 1) finish();
                }
            }["IntroReveal.useEffect.advance"];
            const onWheel = {
                "IntroReveal.useEffect.onWheel": (event)=>{
                    if (event.deltaY <= 0) return;
                    event.preventDefault();
                    advance(event.deltaY);
                }
            }["IntroReveal.useEffect.onWheel"];
            const onTouchStart = {
                "IntroReveal.useEffect.onTouchStart": (event)=>{
                    touchY.current = event.touches[0]?.clientY ?? null;
                }
            }["IntroReveal.useEffect.onTouchStart"];
            const onTouchMove = {
                "IntroReveal.useEffect.onTouchMove": (event)=>{
                    if (touchY.current === null) return;
                    const current = event.touches[0]?.clientY ?? touchY.current;
                    const delta = touchY.current - current;
                    if (delta > 0) {
                        event.preventDefault();
                        advance(delta * 1.5);
                    }
                    touchY.current = current;
                }
            }["IntroReveal.useEffect.onTouchMove"];
            const onKeyDown = {
                "IntroReveal.useEffect.onKeyDown": (event)=>{
                    if (event.key === 'Escape') {
                        finish();
                    } else if ([
                        'ArrowDown',
                        'PageDown',
                        ' '
                    ].includes(event.key)) {
                        event.preventDefault();
                        advance(150);
                    }
                }
            }["IntroReveal.useEffect.onKeyDown"];
            window.addEventListener('wheel', onWheel, {
                passive: false
            });
            window.addEventListener('touchstart', onTouchStart, {
                passive: true
            });
            window.addEventListener('touchmove', onTouchMove, {
                passive: false
            });
            window.addEventListener('keydown', onKeyDown);
            return ({
                "IntroReveal.useEffect": ()=>{
                    window.removeEventListener('wheel', onWheel);
                    window.removeEventListener('touchstart', onTouchStart);
                    window.removeEventListener('touchmove', onTouchMove);
                    window.removeEventListener('keydown', onKeyDown);
                }
            })["IntroReveal.useEffect"];
        }
    }["IntroReveal.useEffect"], [
        finish,
        settled,
        shown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntroReveal.useEffect": ()=>{
            const heroImage = heroImageRef.current;
            const rects = handoffRectsRef.current;
            if (!heroImage || !rects || progress <= 0) return;
            const mix = {
                "IntroReveal.useEffect.mix": (from, to)=>from + (to - from) * progress
            }["IntroReveal.useEffect.mix"];
            Object.assign(heroImage.style, {
                position: 'fixed',
                left: `${mix(rects.start.left, rects.end.left)}px`,
                top: `${mix(rects.start.top, rects.end.top)}px`,
                width: `${mix(rects.start.width, rects.end.width)}px`,
                height: `${mix(rects.start.height, rects.end.height)}px`,
                inset: 'auto',
                transform: 'none',
                zIndex: '30',
                boxShadow: `0 18px 44px rgba(34, 34, 34, ${.13 * (1 - progress)})`
            });
        }
    }["IntroReveal.useEffect"], [
        progress
    ]);
    if (!shown) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "intro-backdrop",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/IntroReveal.tsx",
                lineNumber: 190,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `intro-reveal${settled ? ' intro-settled' : ''}${progress > 0 ? ' intro-moving' : ''}`,
                style: {
                    '--stack-progress': progress
                },
                role: "dialog",
                "aria-modal": "true",
                "aria-label": "Cascade Art photo introduction",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "intro-reveal-brand",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "intro-reveal-monogram",
                                children: "C"
                            }, void 0, false, {
                                fileName: "[project]/src/components/IntroReveal.tsx",
                                lineNumber: 199,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "CASCADE ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "ART"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/IntroReveal.tsx",
                                        lineNumber: 200,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: "PHOTOGRAPHY"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/IntroReveal.tsx",
                                        lineNumber: 200,
                                        columnNumber: 35
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/IntroReveal.tsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/IntroReveal.tsx",
                        lineNumber: 198,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "intro-reveal-stack",
                        children: frames.map((frame, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `intro-frame intro-frame-${index + 1}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: frame.src,
                                    alt: frame.alt,
                                    fill: true,
                                    sizes: "(max-width: 700px) 58vw, 300px",
                                    priority: true
                                }, void 0, false, {
                                    fileName: "[project]/src/components/IntroReveal.tsx",
                                    lineNumber: 205,
                                    columnNumber: 15
                                }, this)
                            }, frame.src, false, {
                                fileName: "[project]/src/components/IntroReveal.tsx",
                                lineNumber: 204,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/IntroReveal.tsx",
                        lineNumber: 202,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "intro-reveal-caption",
                        type: "button",
                        onClick: finish,
                        disabled: !settled,
                        children: [
                            "SCROLL TO ENTER ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "↓"
                            }, void 0, false, {
                                fileName: "[project]/src/components/IntroReveal.tsx",
                                lineNumber: 210,
                                columnNumber: 27
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/IntroReveal.tsx",
                        lineNumber: 209,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/IntroReveal.tsx",
                lineNumber: 191,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/IntroReveal.tsx",
        lineNumber: 189,
        columnNumber: 5
    }, this);
}
_s(IntroReveal, "GGihyUfVNJC1K2jWPFfHoq1HXAk=");
_c = IntroReveal;
var _c;
__turbopack_context__.k.register(_c, "IntroReveal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/PageMotion.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PageMotion",
    ()=>PageMotion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function PageMotion() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PageMotion.useEffect": ()=>{
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const targets = document.querySelectorAll('.ca-statement, .ca-work-card, .ca-service-panel, .ca-about-image, .ca-about-copy, .ca-contact');
            let observer;
            if ('IntersectionObserver' in window) {
                observer = new IntersectionObserver({
                    "PageMotion.useEffect": (entries)=>{
                        entries.forEach({
                            "PageMotion.useEffect": (entry)=>{
                                if (!entry.isIntersecting) return;
                                entry.target.classList.add('is-visible');
                                observer?.unobserve(entry.target);
                            }
                        }["PageMotion.useEffect"]);
                    }
                }["PageMotion.useEffect"], {
                    threshold: 0.12,
                    rootMargin: '0px 0px -6% 0px'
                });
                targets.forEach({
                    "PageMotion.useEffect": (target)=>{
                        target.classList.add('pt-reveal');
                        observer?.observe(target);
                    }
                }["PageMotion.useEffect"]);
            }
            document.documentElement.classList.add('has-scroll-motion');
            const heroImage = document.querySelector('.ca-hero-image');
            let frame = 0;
            const updateHeroZoom = {
                "PageMotion.useEffect.updateHeroZoom": ()=>{
                    frame = 0;
                    if (!heroImage) return;
                    const bounds = heroImage.getBoundingClientRect();
                    const progress = Math.max(0, Math.min(1, window.scrollY / bounds.height));
                    heroImage.style.setProperty('--hero-image-zoom', (1 + progress * 0.16).toFixed(3));
                }
            }["PageMotion.useEffect.updateHeroZoom"];
            const scheduleHeroZoom = {
                "PageMotion.useEffect.scheduleHeroZoom": ()=>{
                    if (frame === 0) frame = window.requestAnimationFrame(updateHeroZoom);
                }
            }["PageMotion.useEffect.scheduleHeroZoom"];
            updateHeroZoom();
            window.addEventListener('scroll', scheduleHeroZoom, {
                passive: true
            });
            window.addEventListener('resize', scheduleHeroZoom);
            return ({
                "PageMotion.useEffect": ()=>{
                    observer?.disconnect();
                    document.documentElement.classList.remove('has-scroll-motion');
                    window.removeEventListener('scroll', scheduleHeroZoom);
                    window.removeEventListener('resize', scheduleHeroZoom);
                    if (frame) window.cancelAnimationFrame(frame);
                }
            })["PageMotion.useEffect"];
        }
    }["PageMotion.useEffect"], []);
    return null;
}
_s(PageMotion, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = PageMotion;
var _c;
__turbopack_context__.k.register(_c, "PageMotion");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ServicesShowcase.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ServicesShowcase",
    ()=>ServicesShowcase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const services = [
    {
        title: 'Portraits',
        tag: 'FOR PEOPLE & FAMILIES',
        description: 'An easygoing session for the people you love and the person you are right now. Natural direction, honest expressions, and room to just be.',
        src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=88',
        alt: 'Natural, relaxed portrait in soft outdoor light'
    },
    {
        title: 'Events',
        tag: 'FOR THE DAYS THAT FLY BY',
        description: 'Thoughtful coverage of the big moments and the little ones happening around them, so you can be present while the story unfolds.',
        src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=88',
        alt: 'Friends gathered together to celebrate an event'
    },
    {
        title: 'Places & stories',
        tag: 'FOR YOUR NEXT CHAPTER',
        description: 'Images shaped by atmosphere, detail and a sense of discovery, bringing a place or idea into focus with its own point of view.',
        src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=88',
        alt: 'Mountain landscape framed by dramatic clouds'
    }
];
function ServicesShowcase() {
    _s();
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const service = services[active];
    const handleKeyDown = (event)=>{
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        setActive((current)=>(current + direction + services.length) % services.length);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "ca-services",
        id: "services",
        "aria-labelledby": "services-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ca-services-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ca-section-marker",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "03"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServicesShowcase.tsx",
                                lineNumber: 47,
                                columnNumber: 44
                            }, this),
                            " WHAT I PHOTOGRAPH"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ServicesShowcase.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "services-title",
                        children: [
                            "Good stories",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/src/components/ServicesShowcase.tsx",
                                lineNumber: 48,
                                columnNumber: 45
                            }, this),
                            "take ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: "many forms."
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServicesShowcase.tsx",
                                lineNumber: 48,
                                columnNumber: 56
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ServicesShowcase.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Choose a starting point. We’ll shape the rest together."
                    }, void 0, false, {
                        fileName: "[project]/src/components/ServicesShowcase.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ServicesShowcase.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ca-service-experience",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ca-service-tabs",
                        role: "tablist",
                        "aria-label": "Photography services",
                        onKeyDown: handleKeyDown,
                        children: services.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                id: `service-tab-${index}`,
                                type: "button",
                                role: "tab",
                                "aria-selected": active === index,
                                "aria-controls": "service-panel",
                                tabIndex: active === index ? 0 : -1,
                                onClick: ()=>setActive(index),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "0",
                                            index + 1
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ServicesShowcase.tsx",
                                        lineNumber: 64,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: item.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ServicesShowcase.tsx",
                                        lineNumber: 65,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        children: "↗"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ServicesShowcase.tsx",
                                        lineNumber: 66,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, item.title, true, {
                                fileName: "[project]/src/components/ServicesShowcase.tsx",
                                lineNumber: 54,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ServicesShowcase.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ca-service-panel",
                        id: "service-panel",
                        role: "tabpanel",
                        "aria-labelledby": `service-tab-${active}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ca-service-image",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: service.src,
                                    alt: service.alt,
                                    fill: true,
                                    sizes: "(max-width: 760px) 100vw, 42vw"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ServicesShowcase.tsx",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServicesShowcase.tsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ca-service-copy",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: service.tag
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ServicesShowcase.tsx",
                                        lineNumber: 81,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: service.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ServicesShowcase.tsx",
                                        lineNumber: 82,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: service.description
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ServicesShowcase.tsx",
                                        lineNumber: 83,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "#contact",
                                        "aria-label": `Ask about ${service.title}`,
                                        children: [
                                            "Let’s talk ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                children: "↗"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ServicesShowcase.tsx",
                                                lineNumber: 84,
                                                columnNumber: 85
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ServicesShowcase.tsx",
                                        lineNumber: 84,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ServicesShowcase.tsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this)
                        ]
                    }, service.title, true, {
                        fileName: "[project]/src/components/ServicesShowcase.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ServicesShowcase.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ServicesShowcase.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
_s(ServicesShowcase, "LYMHw6xE17pbh6ai9qaw76OM0Ms=");
_c = ServicesShowcase;
var _c;
__turbopack_context__.k.register(_c, "ServicesShowcase");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_15b_2agjk72gs._.js.map