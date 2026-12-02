(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/IntroReveal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IntroReveal",
    ()=>IntroReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@types+node@22._8d5fb1d1fe7f3c76e439ca8dbd14f44c/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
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
    },
    {
        src: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=82',
        alt: 'Wildlife in a woodland landscape'
    }
];
function IntroReveal() {
    _s();
    const [shown, setShown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [settled, setSettled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const cardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const progressRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const touchY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntroReveal.useEffect": ()=>{
            if (sessionStorage.getItem('cascade-intro-seen')) return;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            setShown(true);
        }
    }["IntroReveal.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntroReveal.useEffect": ()=>{
            if (!shown) return;
            const timer = window.setTimeout({
                "IntroReveal.useEffect.timer": ()=>setSettled(true)
            }["IntroReveal.useEffect.timer"], 2100);
            return ({
                "IntroReveal.useEffect": ()=>window.clearTimeout(timer)
            })["IntroReveal.useEffect"];
        }
    }["IntroReveal.useEffect"], [
        shown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntroReveal.useEffect": ()=>{
            if (!shown || !settled) return;
            const advance = {
                "IntroReveal.useEffect.advance": (amount)=>{
                    if (amount <= 0) return;
                    const next = Math.min(1, progressRef.current + amount / 760);
                    progressRef.current = next;
                    setProgress(next);
                    if (next >= 1) {
                        window.setTimeout({
                            "IntroReveal.useEffect.advance": ()=>{
                                sessionStorage.setItem('cascade-intro-seen', '1');
                                setShown(false);
                            }
                        }["IntroReveal.useEffect.advance"], 120);
                    }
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
            const onKey = {
                "IntroReveal.useEffect.onKey": (event)=>{
                    if ([
                        'ArrowDown',
                        'PageDown',
                        ' '
                    ].includes(event.key)) {
                        event.preventDefault();
                        advance(150);
                    }
                }
            }["IntroReveal.useEffect.onKey"];
            window.addEventListener('wheel', onWheel, {
                passive: false
            });
            window.addEventListener('touchstart', onTouchStart, {
                passive: true
            });
            window.addEventListener('touchmove', onTouchMove, {
                passive: false
            });
            window.addEventListener('keydown', onKey);
            return ({
                "IntroReveal.useEffect": ()=>{
                    window.removeEventListener('wheel', onWheel);
                    window.removeEventListener('touchstart', onTouchStart);
                    window.removeEventListener('touchmove', onTouchMove);
                    window.removeEventListener('keydown', onKey);
                }
            })["IntroReveal.useEffect"];
        }
    }["IntroReveal.useEffect"], [
        shown,
        settled
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntroReveal.useEffect": ()=>{
            if (progress <= 0 || !cardRef.current) return;
            const target = document.querySelector('.pt-hero-image');
            if (!target) return;
            const card = cardRef.current;
            const start = card.__startRect ?? card.getBoundingClientRect();
            if (!card.__startRect) card.__startRect = start;
            const end = target.getBoundingClientRect();
            const mix = {
                "IntroReveal.useEffect.mix": (a, b)=>a + (b - a) * progress
            }["IntroReveal.useEffect.mix"];
            const left = mix(start.left, end.left);
            const top = mix(start.top, end.top);
            const width = mix(start.width, end.width);
            const height = mix(start.height, end.height);
            card.style.position = 'fixed';
            card.style.left = left + 'px';
            card.style.top = top + 'px';
            card.style.width = width + 'px';
            card.style.height = height + 'px';
            card.style.inset = 'auto';
            card.style.transform = 'none';
            card.style.zIndex = '30';
            card.style.boxShadow = '0 18px 44px #2222';
        }
    }["IntroReveal.useEffect"], [
        progress
    ]);
    if (!shown) return null;
    const finish = ()=>{
        progressRef.current = 1;
        setProgress(1);
        window.setTimeout(()=>{
            sessionStorage.setItem('cascade-intro-seen', '1');
            setShown(false);
        }, 120);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: 'intro-reveal' + (settled ? ' intro-settled' : '') + (progress > 0 ? ' intro-moving' : ''),
        style: {
            '--stack-progress': progress
        },
        role: "status",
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
                        lineNumber: 28,
                        columnNumber: 258
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "CASCADE ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "ART"
                            }, void 0, false, {
                                fileName: "[project]/src/components/IntroReveal.tsx",
                                lineNumber: 28,
                                columnNumber: 320
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "PHOTOGRAPHY"
                            }, void 0, false, {
                                fileName: "[project]/src/components/IntroReveal.tsx",
                                lineNumber: 28,
                                columnNumber: 330
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/IntroReveal.tsx",
                        lineNumber: 28,
                        columnNumber: 306
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/IntroReveal.tsx",
                lineNumber: 28,
                columnNumber: 222
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "intro-reveal-stack",
                children: frames.map((frame, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: index === 4 ? cardRef : undefined,
                        className: 'intro-frame intro-frame-' + (index + 1),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: frame.src,
                            alt: frame.alt,
                            fill: true,
                            sizes: "(max-width: 700px) 58vw, 300px",
                            priority: true
                        }, void 0, false, {
                            fileName: "[project]/src/components/IntroReveal.tsx",
                            lineNumber: 28,
                            columnNumber: 536
                        }, this)
                    }, frame.src, false, {
                        fileName: "[project]/src/components/IntroReveal.tsx",
                        lineNumber: 28,
                        columnNumber: 432
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/IntroReveal.tsx",
                lineNumber: 28,
                columnNumber: 369
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "intro-reveal-caption",
                type: "button",
                onClick: finish,
                children: [
                    "SCROLL TO ENTER ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$types$2b$node$40$22$2e$_8d5fb1d1fe7f3c76e439ca8dbd14f44c$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "↓"
                    }, void 0, false, {
                        fileName: "[project]/src/components/IntroReveal.tsx",
                        lineNumber: 28,
                        columnNumber: 732
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/IntroReveal.tsx",
                lineNumber: 28,
                columnNumber: 644
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/IntroReveal.tsx",
        lineNumber: 28,
        columnNumber: 9
    }, this);
}
_s(IntroReveal, "AwbHyom3c/CXdAEKwXg4Zf1AvWs=");
_c = IntroReveal;
var _c;
__turbopack_context__.k.register(_c, "IntroReveal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_IntroReveal_tsx_117o48cmzjraf._.js.map