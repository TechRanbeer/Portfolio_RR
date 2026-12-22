import { Profile, Project, ProjectCategory } from '../types';

/**
 * HOW TO ADD YOUR REAL PHOTOS:
 * 1. Put your image files inside `public/images/`
 *    Example: `public/images/tachyon-chassis.jpg`
 * 2. Update each project's `thumbnail` and `images` below using `/images/<filename>`
 *    Example:
 *      thumbnail: '/images/tachyon-chassis.jpg',
 *      images: [
 *        { src: '/images/tachyon-chassis.jpg', alt: 'Tachyon trellis chassis', caption: 'Welded frame on jig' },
 *      ],
 */

export const PROFILE: Profile = {
  firstName: 'Ranbeer',
  lastName: 'Raja',
  fullName: 'Ranbeer Raja',
  tagline: 'Mechanical & Embedded Systems Engineering',
  location: 'Thane, Maharashtra, India',
  email: 'ranbeerraja1@gmail.com',
  phone: '+91 97692 20377',
  linkedinUrl: 'https://linkedin.com/in/ranbeerraja',
  githubUrl: 'https://github.com/TechRanbeer',
  resumePdfPath: '/assets/aistudio/Ranbeer_Raja_Engineering_Resume__1__dae21b54.pdf',
  portfolioPdfPath: '/assets/aistudio/Ranbeer_Raja_Engineering_Portfolio_10_Pages_7f53829d.pdf',
  summary:
    'Third-year B.Tech Mechanical Engineering student with a Robotics and AI minor and hands-on experience in automotive design, structural analysis, manufacturing, testing and embedded systems. Currently Mechanical & Structural Analysis Lead at Tachyon Moto India, focusing on CAD/CAE-led vehicle development, manufacturability and subsystem integration. Previously led development of an 11.1 kg race motorcycle chassis and built an ESP32-based GPS-less telemetry prototype. Experienced in integrating mechanical hardware, sensors and software through practical prototypes.',
  keyFacts: [
    {
      value: '11.1 kg',
      label: 'Trellis Chassis Mass',
      context: 'AISI 1020 mild steel, CBR250R',
    },
    {
      value: 'AIR 1',
      label: 'Design · MotoStudent India',
      context: 'AIR 2 Brake · AIR 5 Overall (IC)',
    },
    {
      value: '90.321 MPa',
      label: 'Static FEA Peak Stress',
      context: '0.301 mm max deformation',
    },
    {
      value: '5 Builds',
      label: 'Hardware & Systems',
      context: 'Chassis, IMU, robotics, vision, NAS',
    },
  ],
  education: [
    {
      institution: 'K. J. Somaiya School of Engineering',
      degree: 'B.Tech in Mechanical Engineering | Robotics and AI minor',
      location: 'Mumbai, India',
      period: 'Expected Apr. 2028',
      details:
        'Third-year undergraduate focusing on automotive design, structural analysis, embedded systems, and robotics.',
    },
  ],
  experience: [
    {
      id: 'tachyon-moto-india',
      organization: 'Tachyon Moto India, KJSCE',
      role: 'Mechanical and Structural Analysis Lead',
      location: 'Mumbai, India',
      period: 'Oct. 2025 – Present',
      highlights: [
        'Designed an 11.1 kg AISI 1020 steel trellis chassis in SolidWorks for a CBR250R engine; retained stock engine mounts and defined vehicle geometry and subsystem packaging.',
        'Performed ANSYS structural FEA, stress/deformation evaluation, and DFM iterations; developed a fabrication jig, simplified tube bends, and supported laser cutting, welding, and assembly.',
        'Integrated engine, suspension, and brake interfaces; supported wiring harness and fuel-system soldering, testing, and ANSYS Fluent CFD for fairing development.',
        'FMAE MotoStudent India 2026 (IC): team AIR 1 Design, AIR 2 Brake, and AIR 5 Overall.',
      ],
    },
    {
      id: 'team-eta-india',
      organization: 'Team ETA India, KJSCE',
      role: 'Powertrain Engineer',
      location: 'Mumbai, India',
      period: 'Oct. 2024 – Sep. 2025',
      highlights: [
        'Contributed to drivetrain development, powertrain performance analysis, and Shell Eco-marathon technical compliance documentation.',
      ],
    },
  ],
  skillGroups: [
    {
      label: 'Mechanical & CAE',
      items: [
        'SolidWorks (CSWA)',
        'ANSYS Mechanical',
        'ANSYS Fluent',
        'FEA',
        'CFD',
        'Weldments',
        'Assemblies',
        'Engineering drawings',
        'DFM',
        'FMEA',
        'Structural design',
        'Testing',
        'Prototyping',
      ],
    },
    {
      label: 'Embedded & Automation',
      items: [
        'ESP32',
        'Arduino C/C++',
        'Raspberry Pi',
        'KiCad',
        'Altium Designer',
        'I²C',
        'IMU/sensor integration',
        'Wiring harnesses',
        'Soldering',
        'Siemens S7-1200',
        'TIA Portal',
        'PLC ladder logic',
      ],
    },
    {
      label: 'Programming & Systems',
      items: [
        'Python',
        'MATLAB',
        'Java',
        'MySQL/JDBC',
        'Git',
        'Linux',
        'Docker',
        'React',
        'TypeScript',
        'OpenCV',
        'YOLO',
      ],
    },
  ],
  training: {
    title: 'Industrial Training on Automation & Robotics',
    provider: 'K. J. Somaiya / Festo India',
    date: '14–18 Dec 2026',
    topics: 'Siemens S7-1200, TIA Portal, PLC ladder logic, pneumatics, and electro-pneumatics.',
  },
  credentials: [
    {
      id: 'cswa',
      title: 'SOLIDWORKS Design Associate (CSWA)',
      issuer: 'Dassault Systèmes',
      date: 'Feb 2026',
      category: 'CAD & Mechanical',
      detail:
        'Certification validating parametric 3D part modeling, assembly design, and engineering drawing fundamentals in SolidWorks.',
    },
    {
      id: 'ansys-discovery',
      title: 'Structural Simulation Using Ansys Discovery',
      issuer: 'Ansys',
      date: 'Nov 2026',
      category: 'CAE & Simulation',
      detail:
        'Focused on setting up structural simulation studies, evaluating stress and deformation, and interpreting results.',
    },
    {
      id: 'mathworks-onramps',
      title: 'MathWorks Onramp Certifications',
      issuer: 'MathWorks',
      date: 'Jan – Aug 2026',
      category: 'Engineering Computing',
      detail:
        'Completed MATLAB Onramp (Jan 2026), Image Processing Onramp (Apr 2026), and Simulink Onramp (Aug 2026).',
    },
    {
      id: 'fmae-motostudent',
      title: 'FMAE MotoStudent India Certificate of Achievement',
      issuer: 'FMAE / Tachyon Moto India, KJSCE',
      date: 'Nov 2026',
      category: 'Competition Result',
      detail:
        'Team results in the Internal Combustion category: AIR 1 Design, AIR 2 Brake, and AIR 5 Overall.',
    },
    {
      id: 'festo-training',
      title: 'Industrial Training on Automation & Robotics',
      issuer: 'K. J. Somaiya / Festo India',
      date: '14–18 Dec 2026',
      category: 'Automation & PLC',
      detail:
        'Hands-on industrial training covering Siemens S7-1200 PLCs, TIA Portal programming, PLC ladder logic, and pneumatic systems.',
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'tachyon-chassis',
    slug: 'tachyon-moto-chassis',
    title: 'Tachyon Moto India: Race Motorcycle Chassis',
    shortTitle: 'Race Motorcycle Chassis',
    category: ProjectCategory.AUTOMOTIVE_CAD,
    year: '2025 – Present',
    role: 'Mechanical & Structural Analysis Lead',
    summary:
      '11.1 kg AISI 1020 steel trellis frame designed around the Honda CBR250R engine — owned from SolidWorks geometry and ANSYS validation through DFM, jig fabrication, and physical integration.',
    featured: true,
    thumbnail: '/images/3%20chassis.png',
    thumbnailAlt:
      'Final SolidWorks CAD render of the AISI 1020 mild-steel tubular trellis race motorcycle chassis.',
    images: [
      {
        src: '/images/3%20chassis.png',
        alt: 'Final SolidWorks CAD render of the AISI 1020 steel trellis race motorcycle chassis',
        caption: 'Final SolidWorks trellis chassis model (11.1 kg, AISI 1020 mild steel).',
      },
      {
        src: '/images/2%20bike%20assembly.png',
        alt: 'SolidWorks full motorcycle packaging CAD assembly with fairing, wheels, and swingarm',
        caption: 'Full motorcycle packaging CAD assembly around the Honda CBR250R platform.',
      },
    ],
    outcomeLine: 'AIR 1 Design · AIR 2 Brake · AIR 5 Overall (FMAE MotoStudent India, IC)',
    objective:
      'Design and manufacture a lightweight race motorcycle chassis from scratch around the Honda CBR250R engine, while retaining the stock engine mounting points and meeting the team’s packaging, structural, handling, and budget constraints.',
    specs: [
      { label: 'Material', value: 'AISI 1020 Mild Steel' },
      { label: 'Chassis Mass', value: '11.1 kg' },
      { label: 'Wheelbase', value: '1,380 mm' },
      { label: 'Rake / Trail', value: '22° / 119.5 mm' },
      { label: 'Swingarm Angle', value: '12°' },
      { label: 'Primary Front Tubes', value: '32.5 × 1.6 mm' },
      { label: 'Rear Upper Tubes', value: '25.5 × 1.75 mm' },
      { label: 'Trellis Members', value: '15.7 × 1.5 mm' },
      { label: 'Static Stress (ANSYS)', value: '90.321 MPa' },
      { label: 'Static Deformation', value: '0.301 mm' },
      { label: 'DFM Sample Bend', value: '50 mm radius · 694.73 mm' },
    ],
    pipeline: {
      title: 'Manufacturing Sequence',
      steps: [
        { label: 'Alignment Jig', detail: 'AISI 1020 square channels' },
        { label: 'Cut & Bend', detail: 'Laser-cut & single-axis bends' },
        { label: 'Fit & Weld', detail: 'Controlled locating on jig' },
        { label: 'Integration', detail: 'Engine, swingarm, suspension, brakes' },
      ],
    },
    sections: [
      {
        heading: 'Mechanical Design & Geometry',
        body: 'Developed an AISI 1020 mild-steel trellis frame in SolidWorks. A trellis frame uses triangulated tubular members to transfer forces between the steering head, engine mounts, and swingarm-pivot region—distributing loads across multiple connected members rather than relying on a few large sections alone.',
        bullets: [
          'AISI 1020 was chosen for availability, weldability, and suitability for low-cost fabrication.',
          '32.5 × 1.6 mm primary front members, 25.5 × 1.75 mm rear upper members, and 15.7 × 1.5 mm smaller trellis members tailor bending stiffness to regional load duties without adding mass everywhere.',
          'Final geometry—1,380 mm wheelbase, 22° rake, 119.5 mm trail, and 12° swingarm angle—balances steering response, stability, and wheel, suspension, engine, and rider clearances.',
        ],
      },
      {
        heading: 'Design for Manufacturing (DFM)',
        body: 'Four front members originally required compound, two-axis bends that were difficult to reproduce accurately with available tooling. Those tubes were redesigned as single-axis bends while preserving all required mounting interfaces.',
        bullets: [
          'Example documented member: 50 mm bend radius and 694.73 mm developed centreline length.',
          'Straightened CAD profiles helped communicate exact starting cut lengths to the fabricator.',
          'The AISI 1020 square-channel alignment jig controlled mounting-point geometry and limited weld-induced distortion during assembly.',
        ],
      },
      {
        heading: 'Structural Analysis & Validation',
        body: 'ANSYS Mechanical was used to evaluate von Mises stress and deformation across relevant load cases. Verification records also documented material tensile and bending tests alongside a passed static frame-loading check.',
        callout: {
          label: 'Important Verification Note',
          text: 'The documented static case reported 90.321 MPa maximum equivalent stress and 0.301 mm deformation. A 678.96 MPa local peak seen in an acceleration-case screenshot was flagged as a stress singularity—it is not presented as a verified physical stress and should not be used alone for a factor-of-safety calculation without reviewing load application, constraints, contacts, and mesh convergence.',
        },
      },
    ],
    limitations: [
      'The 678.96 MPa acceleration-case peak is a flagged stress singularity pending mesh convergence and contact refinement.',
    ],
    tools: ['SolidWorks', 'ANSYS Mechanical', 'AISI 1020 Fabrication', 'DFM', 'Static Testing'],
  },
  {
    id: 'flash-telemetry',
    slug: 'flash-motorcycle-telemetry',
    title: 'FLASH: GPS-less Motorcycle Telemetry',
    shortTitle: 'FLASH Motorcycle Telemetry',
    category: ProjectCategory.EMBEDDED_TELEMETRY,
    year: 'Dec. 2026',
    role: 'Embedded Systems & Dynamics Developer',
    summary:
      'Low-cost standalone track logger built on ESP32 and MPU6500 that estimates lean angle, G-forces, riding events, and an experimental relative 2D path without GPS or internet.',
    featured: true,
    thumbnail: '/images/teletry_work.png',
    thumbnailAlt:
      'ESP32 and MPU6500 motorcycle telemetry prototype on a perfboard with a 3.5-inch touchscreen TFT displaying lean angle and acceleration.',
    images: [
      {
        src: '/images/teletry_work.png',
        alt: 'Working telemetry prototype displaying live measurements on the 3.5-inch TFT',
        caption: 'Working bench prototype with live TFT dashboard readout.',
      },
      {
        src: '/images/telemetry_front.jpeg',
        alt: 'Front view of the telemetry perfboard showing 3.5-inch TFT, ESP32 DevKit V1, MPU6500 IMU, and pushbutton',
        caption: 'Top/front perfboard assembly with removable ESP32, MPU6500 IMU, TFT shield, and control button.',
      },
      {
        src: '/images/telemetry_back.jpeg',
        alt: 'Soldered underside wiring connections of the telemetry prototype perfboard',
        caption: 'Soldered underside wiring and power switch layout.',
      },
    ],
    outcomeLine: 'Selected by Tachyon Moto India for motorcycle integration',
    objective:
      'Build a low-cost, portable track logger that lets a motorcycle team measure and record rider and vehicle motion without needing a GPS receiver, internet connection, or commercial telemetry suite.',
    specs: [
      { label: 'Microcontroller', value: 'ESP32 DevKit V1' },
      { label: 'IMU Sensor', value: 'MPU6500 (6-axis, I²C)' },
      { label: 'Display', value: '3.5-in Touchscreen TFT' },
      { label: 'Storage', value: 'SD Card + Flash Fallback' },
      { label: 'Data Export', value: 'Timestamped CSV + Wi-Fi' },
      { label: 'Controls', value: 'Touch UI + Pushbutton' },
      { label: 'Assembly', value: 'Perfboard, Removable Modules' },
      { label: 'Status', value: 'Bench-Verified Prototype' },
    ],
    pipeline: {
      title: 'GPS-less Track Reconstruction Pipeline',
      steps: [
        { label: 'IMU Read', detail: '3-axis accel + gyro (I²C)' },
        { label: 'Orientation', detail: 'Bias cal + axis transform' },
        { label: 'Gravity Comp', detail: 'Fixed-frame acceleration' },
        { label: 'Integration', detail: 'Relative velocity & 2D path' },
      ],
    },
    sections: [
      {
        heading: 'Hardware Architecture',
        body: 'Assembled on a perfboard using soldered connections and removable modules so the prototype stays inexpensive and easy to service between bench tests.',
        bullets: [
          'ESP32 DevKit V1 reads the sensor over I²C, runs motion estimation, updates the TFT dashboard, detects events, and handles logging.',
          'MPU6500 six-axis IMU combines a three-axis accelerometer and three-axis gyroscope.',
          '3.5-inch touchscreen TFT presents live metrics and session controls, paired with a physical pushbutton for session start/stop.',
          'Timestamped CSV files save to microSD with internal flash fallback and Wi-Fi file export supported in firmware.',
        ],
      },
      {
        heading: 'Lean Angle, G-Force & Axis Calibration',
        body: 'Orientation estimation fuses fast rotational response from the gyroscope with gravity-direction input from the accelerometer when motion conditions allow. After calibrating gyroscope bias and transforming measured axes into the motorcycle coordinate frame, the firmware estimates roll (lean), pitch, relative yaw, left/right max lean, longitudinal/lateral/vertical/resultant G-force, and braking/acceleration/corner events.',
        bullets: [
          'Correcting the mounting-axis transformation resolved an early bug where forward acceleration registered as sideways lean; left/right response was verified on the bench.',
        ],
      },
      {
        heading: 'Numerical Motion Estimation',
        body: 'After transforming acceleration into a fixed frame and removing gravity, the system integrates acceleration over each timestep Δt to produce an experimental relative 2D path. User-confirmed stops can serve as zero-velocity references to help constrain drift. V5 software also introduces alternative attitude-estimation modes, filtering, and model uncertainty measures.',
        equationLines: ['v(next) ≈ v + aΔt', 'p(next) ≈ p + vΔt + ½aΔt²'],
      },
    ],
    limitations: [
      'The MPU6500 has no independent absolute heading or speed reference; small bias and orientation errors accumulate over time, so reconstructed path, speed, and distance are estimates rather than GPS-level measurements.',
      'Dashboard, calibration, touch/button controls, and synthetic/mock V5 tests are verified. Real on-vehicle vibration and reference-based accuracy testing remain the next validation stage.',
    ],
    tools: ['ESP32', 'Embedded C++', 'MPU6500', 'I²C', 'Sensor Fusion', 'CSV Telemetry'],
  },
  {
    id: 'six-actuator-arm',
    slug: 'six-actuator-robotic-arm',
    title: 'Six-Actuator Robotic Arm',
    shortTitle: 'Six-Actuator Robotic Arm',
    category: ProjectCategory.ROBOTICS_VISION,
    year: '2026',
    role: 'Mechanical, Electronics & Firmware',
    summary:
      'Compact 3D-printed articulated robotic arm driven by three MG995 and three SG90 servos via an Arduino Uno and PCA9685 PWM driver over USB serial commands.',
    featured: false,
    thumbnail: '/images/six_axis_robotic_arm_crop.JPG',
    thumbnailAlt:
      'Compact 3D-printed six-actuator robotic arm powered by MG995 and SG90 servos wired to an Arduino Uno and PCA9685 driver.',
    images: [
      {
        src: '/images/six_axis_robotic_arm_crop.JPG',
        alt: 'Assembled 3D-printed six-actuator robotic arm with end gripper',
        caption: 'Assembled 3D-printed articulated arm with MG995 and SG90 servos.',
      },
      {
        src: '/images/six_axis_robotic_arm.JPG',
        alt: 'Full test bench setup of the six-actuator robotic arm connected to Arduino Uno and PCA9685',
        caption: 'Working test bench setup wired to the Arduino Uno and PCA9685 PWM driver.',
      },
    ],
    objective:
      'Design, assemble, and control a compact robotic arm using low-cost electromechanical components, custom 3D-printed structural parts, and a microcontroller.',
    specs: [
      { label: 'Controller', value: 'Arduino Uno' },
      { label: 'PWM Driver', value: 'PCA9685 (I²C, 50 Hz)' },
      { label: 'High-Load Actuators', value: '3× MG995 Servos' },
      { label: 'Light Actuators', value: '3× SG90 Micro Servos' },
      { label: 'Update Cycle', value: '20 ms Incremental Step' },
      { label: 'Command Interface', value: 'USB Serial' },
      { label: 'Structure', value: 'Custom 3D-Printed Links' },
    ],
    pipeline: {
      title: 'Control Signal Flow',
      steps: [
        { label: 'Laptop', detail: 'Target channel & PWM' },
        { label: 'Arduino Uno', detail: 'USB serial & range check' },
        { label: 'PCA9685', detail: 'I²C · 50 Hz PWM timing' },
        { label: '6 Servos', detail: '3× MG995 + 3× SG90' },
      ],
    },
    sections: [
      {
        heading: 'Mechanical Design',
        body: 'The arm combines a rotating base, articulated links, joint housings, and a two-jaw gripper. Placing higher-torque MG995 units on heavier proximal duties and lighter SG90 micro servos on distal duties reduces downstream mass and moment arm.',
        equationLines: ['Torque = Force × perpendicular distance'],
      },
      {
        heading: 'Electronics & Control Firmware',
        body: 'Development started on an ESP32 before migrating to an Arduino Uno due to early ESP32 instability. Offloading PWM generation to the PCA9685 over I²C avoids asking the microcontroller to bit-bang all six timing signals directly.',
        bullets: [
          'Serial commands specify a servo channel and target PWM count, validated against configured safe bounds.',
          'Incremental stepping on a 20 ms update cycle (50 Hz PWM) limits sudden jumps for smoother motion.',
          'Firmware includes a command to return all channels to their centre positions.',
        ],
      },
      {
        heading: 'Demonstrated Results',
        body: 'Demonstrations show the arm raised, lowered, and extended across multiple configurations, with the final Uno-based controller commanding all six actuators independently.',
      },
    ],
    limitations: [
      'The gripper counts among the six actuators, so this build is not claimed as six independent spatial degrees of freedom.',
      'Joint angles are not measured with external encoders, and payload, positional accuracy, repeatability, and workspace were not quantitatively benchmarked.',
      'Inverse kinematics, ROS 2 integration, and autonomous trajectory planning are planned future extensions rather than part of the demonstrated version.',
    ],
    tools: ['Arduino Uno', 'PCA9685', 'I²C', 'C/C++', '3D Printing', 'Servo Control'],
  },
  {
    id: 'ai-vision-camera',
    slug: 'ai-object-recognition-camera',
    title: 'AI Object Recognition Camera',
    shortTitle: 'AI Object Recognition Camera',
    category: ProjectCategory.ROBOTICS_VISION,
    year: 'Oct. 2026',
    role: 'Embedded Vision & Dataset Developer',
    summary:
      'Live Wi-Fi video from an ESP32-CAM processed on a laptop with Python, OpenCV, and a custom-trained YOLO11n model for real-time custom object detection.',
    featured: false,
    thumbnail: '/images/ai_cam_work.png',
    thumbnailAlt:
      'ESP32-CAM live video window running custom YOLO11n object recognition on a laptop.',
    images: [
      {
        src: '/images/ai_cam_work.png',
        alt: 'Laptop running Python, OpenCV, and YOLO11n live object detection on the ESP32-CAM feed',
        caption: 'Live ESP32-CAM recognition demonstration with Python, OpenCV, and custom YOLO11n model.',
      },
    ],
    objective:
      'Demonstrate real-time recognition of a custom object from live camera footage by pairing a constrained embedded Wi-Fi camera with a computer-vision model running on a host laptop.',
    specs: [
      { label: 'Camera Node', value: 'ESP32-CAM (Wi-Fi Stream)' },
      { label: 'Inference Host', value: 'Laptop (Python + OpenCV)' },
      { label: 'Detector Model', value: 'Custom-Trained YOLO11n' },
      { label: 'Training Set', value: '400 Augmented Images' },
      { label: 'Validation Set', value: '100 Images' },
      { label: 'Verified Output', value: 'Live Bounding Box + Label' },
    ],
    pipeline: {
      title: 'Vision Processing Pipeline',
      steps: [
        { label: 'ESP32-CAM', detail: 'Captures live frames' },
        { label: 'Wi-Fi Stream', detail: 'Sends feed to laptop' },
        { label: 'OpenCV', detail: 'Video ingest & overlay' },
        { label: 'YOLO11n', detail: 'Custom object detection' },
      ],
    },
    sections: [
      {
        heading: 'System Architecture',
        body: 'Separating image capture from compute allows the low-power ESP32-CAM to supply live Wi-Fi imagery while the laptop executes Python, OpenCV, and YOLO11n object detection without overwhelming embedded RAM or compute.',
      },
      {
        heading: 'Dataset Preparation & Training',
        body: 'Original photographs of the custom target object were expanded via data augmentation into 400 training images and 100 validation images. Training frames teach the detector visual features, while validation images check behavior on unseen inputs. The recorded demonstration verifies live bounding-box and class-label output over camera video.',
      },
    ],
    limitations: [
      'Dataset image counts (400 / 100) are not an accuracy percentage.',
      'Measured detection accuracy (mAP), frame rate, and automatic physical camera tracking were not verified in the project records.',
    ],
    tools: ['ESP32-CAM', 'Python', 'OpenCV', 'YOLO11n', 'Data Augmentation'],
  },
  {
    id: 'rpi-nas',
    slug: 'raspberry-pi-nas-server',
    title: 'Raspberry Pi 5 NAS & Home Server',
    shortTitle: 'Raspberry Pi 5 NAS',
    category: ProjectCategory.LINUX_SYSTEMS,
    year: '2025 – Present',
    role: 'Systems Administrator (Personal Lab)',
    summary:
      'Self-hosted Ubuntu NAS built on a Raspberry Pi 5 and 1 TB NVMe SSD over PCIe, running containerized services with persistent volumes, firewalling, and Tailscale mesh VPN access.',
    featured: false,
    thumbnail: '/images/nas3.jpeg',
    thumbnailAlt:
      'Raspberry Pi 5 with GeeekPi N04 M.2 PCIe adapter and 1 TB Kioxia EXCERIA PLUS G3 NVMe SSD.',
    images: [
      {
        src: '/images/nas3.jpeg',
        alt: 'Raspberry Pi 5 with M.2 PCIe adapter and 1 TB Kioxia NVMe SSD on studio backdrop',
        caption: 'Raspberry Pi 5 (4 GB) paired with GeeekPi N04 M.2 adapter and 1 TB Kioxia EXCERIA PLUS G3 NVMe SSD.',
      },
      {
        src: '/images/nas2.jpeg',
        alt: 'Dark-background hardware view of the Raspberry Pi 5 NAS NVMe storage assembly',
        caption: 'Alternate hardware view showing the stacked PCIe NVMe assembly.',
      },
    ],
    objective:
      'Build a compact personal network-attached storage (NAS) server capable of managing files, hosting applications, and providing encrypted private remote access without relying solely on commercial cloud services.',
    specs: [
      { label: 'Compute', value: 'Raspberry Pi 5 (4 GB RAM)' },
      { label: 'Storage Drive', value: '1 TB Kioxia EXCERIA PLUS G3' },
      { label: 'Interface Adapter', value: 'GeeekPi N04 M.2 PCIe' },
      { label: 'Operating System', value: 'Ubuntu Linux' },
      { label: 'Orchestration', value: 'Docker & Docker Compose' },
      { label: 'Services', value: 'Nextcloud, CasaOS, Portainer, Cockpit, Watchtower' },
      { label: 'Remote Access', value: 'Tailscale Mesh VPN + Firewall' },
    ],
    pipeline: {
      title: 'Access & Storage Architecture',
      steps: [
        { label: 'Authorized Device', detail: 'Remote client' },
        { label: 'Tailscale VPN', detail: 'Encrypted mesh tunnel' },
        { label: 'Ubuntu + Docker', detail: 'Firewall & Compose stack' },
        { label: '1 TB NVMe SSD', detail: 'Persistent service volumes' },
      ],
    },
    sections: [
      {
        heading: 'Hardware & Storage Setup',
        body: 'Pairing a Raspberry Pi 5 (4 GB RAM) with a 1 TB Kioxia EXCERIA PLUS G3 NVMe SSD via a GeeekPi N04 M.2 PCIe adapter provides dedicated persistent storage for files and container volumes instead of relying on USB flash media.',
      },
      {
        heading: 'Containerized Service Stack',
        body: 'Ubuntu manages the Linux filesystem, networking, and CLI tooling, while Docker and Docker Compose isolate dependencies and keep storage volume mounts repeatable across Nextcloud (file storage & sync), CasaOS, Portainer, Cockpit, and Watchtower. Application data resides on persistent NVMe mounts rather than disposable container layers.',
      },
      {
        heading: 'Private Remote Access & Troubleshooting',
        body: 'A local firewall paired with Tailscale enables authorized devices to reach the server privately from outside the home network without public port forwarding. During setup, a filesystem ownership command failed due to an incorrect default Linux username—identifying the active account and correcting mount ownership resolved container write access.',
      },
    ],
    limitations: [
      'Real-world transfer speed, long-term uptime, and disk-failure recovery have not been quantitatively benchmarked; advertised SSD peak throughput is not used as NAS throughput.',
      'A single-drive NAS is not a backup on its own—off-device copies remain essential for irreplaceable data.',
    ],
    tools: ['Raspberry Pi 5', 'Ubuntu', 'Docker Compose', 'Nextcloud', 'Tailscale', 'Linux CLI'],
  },
];
