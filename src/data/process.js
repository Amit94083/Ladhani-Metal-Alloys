import { FaTruckLoading, FaSearch, FaBoxOpen, FaClipboardCheck, FaHandshake, FaShippingFast } from 'react-icons/fa';

export const processSteps = [
  {
    id: 1,
    title: 'Requirement Intake',
    description: 'We understand your exact grade, quantity, and delivery requirements to source the right metal at the best price.',
    icon: FaClipboardCheck,
    color: '#CC1414',
  },
  {
    id: 2,
    title: 'Sourcing & Procurement',
    description: 'We leverage our network of certified mills, smelters, and trusted suppliers across India and globally.',
    icon: FaSearch,
    color: '#AA0000',
  },
  {
    id: 3,
    title: 'Quality Verification',
    description: 'Every lot is inspected for grade compliance and comes with mill test certificates or third-party lab reports.',
    icon: FaClipboardCheck,
    color: '#E53935',
  },
  {
    id: 4,
    title: 'Stock & Storage',
    description: 'Materials are stored in our organised warehouse under proper conditions to maintain quality and traceability.',
    icon: FaBoxOpen,
    color: '#CC1414',
  },
  {
    id: 5,
    title: 'Order Confirmation',
    description: 'Transparent pricing, clear documentation, and quick order processing — no hidden charges, no delays.',
    icon: FaHandshake,
    color: '#AA0000',
  },
  {
    id: 6,
    title: 'Pan-India Dispatch',
    description: 'Reliable logistics network for timely doorstep delivery across India with real-time shipment tracking.',
    icon: FaShippingFast,
    color: '#E53935',
  },
];
