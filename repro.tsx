// Idiomatic framer-motion / Motion usage, verbatim from
// https://motion.dev/docs/react-use-motion-template
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

export function Transform() {
    const x = useMotionValue(100);
    const transform = useMotionTemplate`transform(${x}px)`;
    return <motion.div style={{ transform }} />;
}

export function DropShadow() {
    const shadowX = useSpring(0);
    const shadowY = useMotionValue(0);
    const filter = useMotionTemplate`drop-shadow(${shadowX}px ${shadowY}px 20px rgba(0,0,0,0.3))`;
    return <motion.div style={{ filter }} />;
}
