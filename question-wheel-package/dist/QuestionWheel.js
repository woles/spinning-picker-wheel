"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionWheel = QuestionWheel;
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
var DEFAULT_COLORS = [
    "#3369e8", // Blue
    "#d50f25", // Red
    "#eeb211", // Yellow
    "#009925", // Green
    "#ff6600", // Orange
    "#9933cc", // Purple
    "#00ccff", // Cyan
    "#ff3399", // Pink
];
function QuestionWheel(_a) {
    var questions = _a.questions, soundUrl = _a.soundUrl, _b = _a.colors, colors = _b === void 0 ? DEFAULT_COLORS : _b;
    var _c = (0, react_1.useState)(false), isSpinning = _c[0], setIsSpinning = _c[1];
    var _d = (0, react_1.useState)(null), selectedQuestion = _d[0], setSelectedQuestion = _d[1];
    var _e = (0, react_1.useState)(false), isWaitingForModal = _e[0], setIsWaitingForModal = _e[1];
    var _f = (0, react_1.useState)(false), isClosing = _f[0], setIsClosing = _f[1];
    var _g = (0, react_1.useState)(false), isMounted = _g[0], setIsMounted = _g[1];
    var _h = (0, react_1.useState)(true), isSoundEnabled = _h[0], setIsSoundEnabled = _h[1];
    var wheelRef = (0, react_1.useRef)(null);
    var idleRotationRef = (0, react_1.useRef)(0);
    var audioRef = (0, react_1.useRef)(null);
    var animationFrameRef = (0, react_1.useRef)(undefined);
    var safeColors = colors.length > 0 ? colors : DEFAULT_COLORS;
    var displayQuestions = questions.slice(0, 24);
    var numSegments = displayQuestions.length;
    if (numSegments === 0) {
        return (0, jsx_runtime_1.jsx)("div", { className: "text-center p-4 text-gray-500", children: "No questions provided" });
    }
    var anglePerSegment = 360 / numSegments;
    (0, react_1.useEffect)(function () {
        if (soundUrl) {
            audioRef.current = new Audio(soundUrl);
            audioRef.current.loop = false;
        }
        var timer = setTimeout(function () { return setIsMounted(true); }, 0);
        return function () { return clearTimeout(timer); };
    }, [soundUrl]);
    (0, react_1.useEffect)(function () {
        if (!isMounted || isSpinning || selectedQuestion || isWaitingForModal)
            return;
        var rotateIdle = function () {
            idleRotationRef.current += 0.1;
            if (wheelRef.current) {
                wheelRef.current.style.transform = "rotate(".concat(idleRotationRef.current, "deg)");
            }
            animationFrameRef.current = requestAnimationFrame(rotateIdle);
        };
        animationFrameRef.current = requestAnimationFrame(rotateIdle);
        return function () {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [isMounted, isSpinning, selectedQuestion, isWaitingForModal]);
    var spinWheel = function () {
        if (isSpinning || selectedQuestion || isWaitingForModal)
            return;
        setIsSpinning(true);
        setSelectedQuestion(null);
        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
        }
        if (isSoundEnabled && audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(function (e) { return console.log("Audio play failed:", e); });
        }
        var winnerIndex = Math.floor(Math.random() * numSegments);
        var extraSpins = 5;
        var baseSpin = 360 * extraSpins;
        var segmentCenter = (winnerIndex * anglePerSegment) + (anglePerSegment / 2);
        var currentRotation = idleRotationRef.current;
        var targetAngle = (180 - segmentCenter);
        var normalizedTargetAngle = ((targetAngle % 360) + 360) % 360;
        var currentAngle = currentRotation % 360;
        var normalizedCurrentAngle = ((currentAngle % 360) + 360) % 360;
        var rotationNeeded = normalizedTargetAngle - normalizedCurrentAngle;
        if (rotationNeeded < 0) {
            rotationNeeded += 360;
        }
        var newRotation = currentRotation + rotationNeeded + baseSpin;
        idleRotationRef.current = newRotation;
        if (wheelRef.current) {
            wheelRef.current.style.transition = "transform 2.5s cubic-bezier(0.25, 0.1, 0.25, 1)";
            wheelRef.current.style.transform = "rotate(".concat(newRotation, "deg)");
        }
        setTimeout(function () {
            setIsSpinning(false);
            if (wheelRef.current) {
                wheelRef.current.style.transition = "none";
            }
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
            setIsWaitingForModal(true);
            setTimeout(function () {
                setSelectedQuestion(displayQuestions[winnerIndex]);
                setIsWaitingForModal(false);
            }, 1000);
        }, 2700);
    };
    var closeModal = function () {
        setIsClosing(true);
        setTimeout(function () {
            setSelectedQuestion(null);
            setIsClosing(false);
        }, 300);
    };
    var getSegmentPath = function (index) {
        var startAngle = index * anglePerSegment;
        var endAngle = (index + 1) * anglePerSegment;
        var startRad = (Math.PI / 180) * startAngle;
        var endRad = (Math.PI / 180) * endAngle;
        var radius = 200;
        var center = 200;
        var x1 = center + radius * Math.cos(startRad);
        var y1 = center + radius * Math.sin(startRad);
        var x2 = center + radius * Math.cos(endRad);
        var y2 = center + radius * Math.sin(endRad);
        return "M ".concat(center, " ").concat(center, " L ").concat(x1, " ").concat(y1, " A ").concat(radius, " ").concat(radius, " 0 0 1 ").concat(x2, " ").concat(y2, " Z");
    };
    return ((0, jsx_runtime_1.jsxs)("section", { className: "flex flex-col items-center justify-center py-8", "aria-label": "Interactive question wheel", children: [(0, jsx_runtime_1.jsxs)("div", { className: "relative w-[600px] h-[600px] max-w-full max-h-[90vw] cursor-pointer", onClick: spinWheel, role: "img", "aria-label": isSpinning ? "Wheel is spinning" : "Question wheel, click to spin", children: [(0, jsx_runtime_1.jsx)("div", { className: "absolute top-1/2 left-[-28px] transform -translate-y-1/2 z-10 w-0 h-0 border-t-[20px] border-t-transparent border-b-[20px] border-b-transparent border-l-[40px] border-l-stone-600", "aria-hidden": "true" }), (0, jsx_runtime_1.jsx)("div", { ref: wheelRef, className: "w-full h-full", children: (0, jsx_runtime_1.jsx)("svg", { viewBox: "0 0 400 400", className: "w-full h-full", children: isMounted && displayQuestions.map(function (q, i) { return ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("path", { d: getSegmentPath(i), fill: safeColors[i % safeColors.length], stroke: "white", strokeWidth: "2" }), (0, jsx_runtime_1.jsx)("text", { x: "10", y: "200", fill: "white", fontSize: "12", fontWeight: "bold", textAnchor: "start", alignmentBaseline: "middle", transform: "rotate(".concat((i * anglePerSegment) + (anglePerSegment / 2) + 180, ", 200, 200)"), children: q.slice(0, 22) + (q.length > 22 ? "..." : "") })] }, i)); }) }) }), (0, jsx_runtime_1.jsx)("button", { onClick: function (e) { e.stopPropagation(); spinWheel(); }, disabled: isSpinning, className: "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center border-4 border-gray-200 z-20 font-bold text-gray-800 hover:bg-gray-50 disabled:opacity-50 text-sm text-center leading-tight p-2 cursor-pointer", "aria-label": isSpinning ? "Wheel is spinning, please wait" : "Spin the wheel to select a random question", children: isSpinning ? "..." : "Click to Spin" }), (0, jsx_runtime_1.jsx)("button", { onClick: function (e) {
                            e.stopPropagation();
                            setIsSoundEnabled(!isSoundEnabled);
                        }, className: "absolute bottom-0 right-0 m-4 p-3 bg-slate-800/80 backdrop-blur-sm rounded-full text-amber-400 hover:bg-slate-700 hover:text-amber-300 transition-all shadow-lg border border-amber-500/30 z-30", "aria-label": isSoundEnabled ? "Mute sound" : "Enable sound", children: isSoundEnabled ? ((0, jsx_runtime_1.jsx)("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: (0, jsx_runtime_1.jsx)("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" }) })) : ((0, jsx_runtime_1.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: [(0, jsx_runtime_1.jsx)("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" }), (0, jsx_runtime_1.jsx)("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" })] })) })] }), selectedQuestion && ((0, jsx_runtime_1.jsx)("div", { className: "fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 px-4 transition-opacity duration-300 ".concat(isClosing ? 'opacity-0' : 'opacity-100'), onClick: closeModal, role: "dialog", "aria-modal": "true", "aria-labelledby": "question-modal-title", "aria-describedby": "question-modal-description", children: (0, jsx_runtime_1.jsxs)("div", { className: "bg-gradient-to-br from-slate-900 to-red-950 p-4 sm:p-6 md:p-8 rounded-2xl shadow-[0_0_50px_rgba(251,191,36,0.2)] max-w-lg w-full text-center border border-amber-500/30 ".concat(isClosing ? 'animate-modal-pop-out' : 'animate-modal-pop'), onClick: function (e) { return e.stopPropagation(); }, children: [(0, jsx_runtime_1.jsx)("h3", { className: "text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 md:mb-6 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 bg-clip-text text-transparent drop-shadow-sm", id: "question-modal-title", children: "The Question Is:" }), (0, jsx_runtime_1.jsx)("p", { className: "text-lg sm:text-xl md:text-2xl text-amber-50 mb-6 sm:mb-8 md:mb-10 font-medium leading-relaxed", id: "question-modal-description", children: selectedQuestion }), (0, jsx_runtime_1.jsx)("button", { onClick: closeModal, className: "w-full sm:w-auto px-8 py-3 sm:py-3.5 bg-gradient-to-r from-yellow-500 to-amber-600 text-slate-900 rounded-full font-bold text-base sm:text-lg hover:from-yellow-400 hover:to-amber-500 transition-all shadow-lg hover:shadow-amber-500/50 cursor-pointer", "aria-label": "Close question modal", children: "Close" })] }) }))] }));
}
