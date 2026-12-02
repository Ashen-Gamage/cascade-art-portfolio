module.exports = [
"[project]/src/components/IntroReveal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IntroReveal",
    ()=>IntroReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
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
    },
    {
        src: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=82',
        alt: 'Wildlife in a woodland landscape'
    }
];
function IntroReveal() {
    const [shown, setShown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [settled, setSettled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const cardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const startRectRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const progressRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const touchY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const finishTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const finish = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setShown(false);
            return;
        }
        if (finishTimer.current !== null) return;
        progressRef.current = 1;
        setProgress(1);
        finishTimer.current = window.setTimeout(()=>{
            setShown(false);
            finishTimer.current = null;
        }, 140);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setSettled(true);
        }
        return ()=>{
            if (finishTimer.current !== null) window.clearTimeout(finishTimer.current);
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!shown) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return ()=>{
            document.body.style.overflow = previousOverflow;
        };
    }, [
        shown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!shown || settled) return;
        const fallback = window.setTimeout(()=>setSettled(true), 2200);
        return ()=>window.clearTimeout(fallback);
    }, [
        shown,
        settled
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!shown || !settled) return;
        const advance = (amount)=>{
            if (amount <= 0 || progressRef.current >= 1) return;
            const next = Math.min(1, progressRef.current + amount / 760);
            progressRef.current = next;
            setProgress(next);
            if (next === 1) finish();
        };
        const onWheel = (event)=>{
            if (event.deltaY <= 0) return;
            event.preventDefault();
            advance(event.deltaY);
        };
        const onTouchStart = (event)=>{
            touchY.current = event.touches[0]?.clientY ?? null;
        };
        const onTouchMove = (event)=>{
            if (touchY.current === null) return;
            const current = event.touches[0]?.clientY ?? touchY.current;
            const delta = touchY.current - current;
            if (delta > 0) {
                event.preventDefault();
                advance(delta * 1.5);
            }
            touchY.current = current;
        };
        const onKeyDown = (event)=>{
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
        };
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
        return ()=>{
            window.removeEventListener('wheel', onWheel);
            window.removeEventListener('touchstart', onTouchStart);
            window.removeEventListener('touchmove', onTouchMove);
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [
        finish,
        settled,
        shown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const card = cardRef.current;
        const target = document.querySelector('.pt-hero-image');
        if (!card || !target || progress <= 0) return;
        const start = startRectRef.current ?? card.getBoundingClientRect();
        startRectRef.current = start;
        const end = target.getBoundingClientRect();
        const mix = (from, to)=>from + (to - from) * progress;
        Object.assign(card.style, {
            position: 'fixed',
            left: `${mix(start.left, end.left)}px`,
            top: `${mix(start.top, end.top)}px`,
            width: `${mix(start.width, end.width)}px`,
            height: `${mix(start.height, end.height)}px`,
            inset: 'auto',
            transform: 'none',
            zIndex: '30'
        });
    }, [
        progress
    ]);
    if (!shown) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `intro-reveal${settled ? ' intro-settled' : ''}${progress > 0 ? ' intro-moving' : ''}`,
        style: {
            '--stack-progress': progress
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Cascade Art photo introduction",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "intro-reveal-brand",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "intro-reveal-monogram",
                        children: "C"
                    }, void 0, false, {
                        fileName: "[project]/src/components/IntroReveal.tsx",
                        lineNumber: 145,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "CASCADE ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "ART"
                            }, void 0, false, {
                                fileName: "[project]/src/components/IntroReveal.tsx",
                                lineNumber: 146,
                                columnNumber: 23
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "PHOTOGRAPHY"
                            }, void 0, false, {
                                fileName: "[project]/src/components/IntroReveal.tsx",
                                lineNumber: 146,
                                columnNumber: 33
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/IntroReveal.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/IntroReveal.tsx",
                lineNumber: 144,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "intro-reveal-stack",
                children: frames.map((frame, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: index === frames.length - 1 ? cardRef : undefined,
                        className: `intro-frame intro-frame-${index + 1}`,
                        onAnimationEnd: (event)=>{
                            if (index === frames.length - 1 && event.animationName === 'intro-card-5') {
                                setSettled(true);
                            }
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: frame.src,
                            alt: frame.alt,
                            fill: true,
                            sizes: "(max-width: 700px) 58vw, 300px",
                            priority: true
                        }, void 0, false, {
                            fileName: "[project]/src/components/IntroReveal.tsx",
                            lineNumber: 160,
                            columnNumber: 13
                        }, this)
                    }, frame.src, false, {
                        fileName: "[project]/src/components/IntroReveal.tsx",
                        lineNumber: 150,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/IntroReveal.tsx",
                lineNumber: 148,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "intro-reveal-caption",
                type: "button",
                onClick: finish,
                disabled: !settled,
                children: [
                    "SCROLL TO ENTER ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "↓"
                    }, void 0, false, {
                        fileName: "[project]/src/components/IntroReveal.tsx",
                        lineNumber: 165,
                        columnNumber: 25
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/IntroReveal.tsx",
                lineNumber: 164,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/IntroReveal.tsx",
        lineNumber: 137,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/PageMotion.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PageMotion",
    ()=>PageMotion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
function PageMotion() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const targets = document.querySelectorAll('.pt-intro, .pt-work-card, .pt-service, .pt-about-image, .pt-about-copy, .pt-contact');
        let observer;
        if ('IntersectionObserver' in window) {
            observer = new IntersectionObserver((entries)=>{
                entries.forEach((entry)=>{
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('is-visible');
                    observer?.unobserve(entry.target);
                });
            }, {
                threshold: 0.12,
                rootMargin: '0px 0px -6% 0px'
            });
            targets.forEach((target)=>{
                target.classList.add('pt-reveal');
                observer?.observe(target);
            });
        }
        document.documentElement.classList.add('has-scroll-motion');
        const heroImage = document.querySelector('.pt-hero-image');
        let frame = 0;
        const updateHeroZoom = ()=>{
            frame = 0;
            if (!heroImage) return;
            const bounds = heroImage.getBoundingClientRect();
            const progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)));
            heroImage.style.setProperty('--hero-image-zoom', (1 + progress * 0.16).toFixed(3));
        };
        const scheduleHeroZoom = ()=>{
            if (frame === 0) frame = window.requestAnimationFrame(updateHeroZoom);
        };
        updateHeroZoom();
        window.addEventListener('scroll', scheduleHeroZoom, {
            passive: true
        });
        window.addEventListener('resize', scheduleHeroZoom);
        return ()=>{
            observer?.disconnect();
            document.documentElement.classList.remove('has-scroll-motion');
            window.removeEventListener('scroll', scheduleHeroZoom);
            window.removeEventListener('resize', scheduleHeroZoom);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, []);
    return null;
}
}),
];

//# sourceMappingURL=src_components_0p3obfs6__jny._.js.map