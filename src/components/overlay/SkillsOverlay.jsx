import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaPython, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaLinux, 
  FaNetworkWired, FaMicrochip, FaBrain
} from 'react-icons/fa';
import {
  SiC, SiCplusplus, SiExpress, SiMongodb, SiFlask, SiScapy, 
  SiArduino, SiOpencv, SiNumpy, SiPandas, SiTensorflow
} from 'react-icons/si';
import { useOverlayLock } from '../../hooks/useOverlayLock';
import './SkillsOverlay.css';

const skills = [
  { icon: <SiC />, label: 'C' },
  { icon: <SiCplusplus />, label: 'C++' },
  { icon: <FaPython />, label: 'Python' },
  { icon: <FaHtml5 />, label: 'HTML' },
  { icon: <FaCss3Alt />, label: 'CSS' },
  { icon: <FaJs />, label: 'JavaScript' },
  { icon: <FaReact />, label: 'React' },
  { icon: <SiExpress />, label: 'Express' },
  { icon: <FaNodeJs />, label: 'Node.js' },
  { icon: <SiMongodb />, label: 'MongoDB' },
  { icon: <SiFlask />, label: 'Flask' },
  { icon: <FaLinux />, label: 'Linux' },
  { icon: <SiScapy />, label: 'Scapy' },
  { icon: <FaNetworkWired />, label: 'NS-3' },
  { icon: <SiArduino />, label: 'Embedded' },
  { icon: <FaMicrochip />, label: 'Arduino' },
  { icon: <SiTensorflow />, label: 'TensorFlow' },
  { icon: <SiOpencv />, label: 'OpenCV' },
  { icon: <FaBrain />, label: 'Machine Learning' },
  { icon: <SiNumpy />, label: 'NumPy' },
];