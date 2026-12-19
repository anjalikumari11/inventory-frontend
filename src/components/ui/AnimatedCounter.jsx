import { motion, useSpring, useTransform } from 'motion/react'
import { useEffect } from 'react'
function AnimatedCounter({ value = 0, formatter = (number) => Math.round(number).toLocaleString('en-IN') }) { const spring = useSpring(0, { stiffness: 80, damping: 18 }); const display = useTransform(spring, formatter); useEffect(() => spring.set(value), [spring, value]); return <motion.span>{display}</motion.span> }
export default AnimatedCounter
