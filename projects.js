/* Project content. Media paths are relative to the site root. */
const V = (src, cap) => ({ type: 'vid', src: 'vid-' + src + '.mp4', poster: 'vid-' + src + '.jpg', cap });
const I = (src, cap) => ({ type: 'img', src: 'img-' + src + '.jpg', cap });

const PROJECTS = [
  {
    id: 'lab', num: '01', title: 'Continuum Robot Design and Control',
    short: 'A one-piece printed tentacle, a motor bank 55% smaller, and a tested curvature controller for a five-segment continuum robot.',
    meta: 'Undergraduate research \u00B7 Robotic Actuators & Dynamics Lab, ASU \u00B7 Dr. Jiefeng Sun', tags: ['CAD', 'Fabrication', 'Controls', 'Embedded'], focus: '50% 55%',
    outcome: 'As an undergraduate researcher in ASU\u2019s Robotic Actuators & Dynamics Lab, under Dr. Jiefeng Sun, I redesigned the hardware of a tendon-driven continuum robot, then tested it. The tentacle is now a one-piece, two-material (TPU and PLA) print instead of many segments glued to NiTi rods, and the motor bank is 55% smaller by volume. I also built open-loop curvature control for one segment of the planned five-segment robot. The best settings reached about 79% of the commanded bend.',
    contrib: [
      'Designed a novel one-piece tentacle: a dual-material TPU and PLA part printed in a single job. The lab\u2019s original design was many segments glued to NiTi rods. Two design cycles later, assembly is much easier.',
      'Helped redesign the motor bank in CAD, cutting its volume by 55% from the original.',
      'Built the control stack: a Teensy 4.1 CAN link to three motors plus a BNO085 IMU over UART. Early \u201cmotors won\u2019t enable\u201d failures traced back to the CAN wiring, not the kinematics.',
      'Wrote the Python test pipeline. It converts commanded curvatures into per-motor tendon payout with constant-curvature geometry, homes the segment, runs 30 s random pose sequences, and logs at 400 Hz.',
      'Measured results independently by recovering actual curvature from the IMU quaternion, then scored every run for bend accuracy, heading error, and cable slack.',
      'Swept position gain, feedforward torque, and a minimum-payout floor, saving a CSV and a plot for each run. Started with single-motor position and MIT-mode tests of a RobStride actuator.'
    ],
    details: [
      'Best result: about 79% of the commanded bend across 20+ logged runs.',
      'A repeatable heading offset of about 35\u00B0 survived every gain change. That points to the geometry model (one- vs. two-cable payout), not the controller.',
      'Taut vs. accurate: with no payout floor the segment reached 75\u201384% of the commanded bend with slack cables. A +0.10 rad floor removed most slack but dropped the bend to 36\u201341%.',
      'Raising KP from 12 to 50 cut motor tracking error from about 0.034 to 0.01 rad without improving curvature accuracy.',
      'Test segment: 265 mm long (230 mm bends), 20 mm OD, three tendons, 14.5 mm pulleys.'
    ],
    media: [
      I('lab-bench', 'Two segment test stands on the lab bench'),
      V('lab-test', 'One-segment test run'),
      I('lab-bent', 'Segment bent under tendon control'),
      I('lab-live', 'Live curvature view on the laptop while the segment bends'),
      I('lab-plot', 'Run 2: motor angles and torque, commanded vs. measured curvature, and the IMU quaternion'),
      I('lab-base', 'Base of the test stand with tendon pulleys and motors'),
      I('lab-motors', 'Close-up of the actuator base'),
      I('lab-imu-tip', 'IMU board mounted at the segment tip'),
      I('lab-imu', 'BNO085 IMU used to measure the bend'),
      I('lab-setup', 'Bench setup with power supply and electronics')
    ]
  },
  {
    id: 'swerve', num: '02', title: 'VEX IQ Swerve Drive',
    short: 'Four independently steered pods and eight motors, built entirely from VEX IQ parts.',
    meta: 'Independent build \u00B7 VEX IQ \u00B7 VEXcode \u00B7 SolidWorks', tags: ['CAD', 'Controls', 'Fabrication'], focus: '50% 50%',
    outcome: 'I designed, built, and programmed a swerve drive in which four pods each steer and drive independently, so the robot moves in any direction while turning. It is the first working swerve drive built from VEX IQ parts that I know of. I modeled the first pod from scratch in SolidWorks, then tested many combinations of VEX IQ parts and went through about three pod iterations before the final design.',
    contrib: [
      'Designed the first pod from scratch in SolidWorks, then built about three pod iterations out of VEX IQ parts before settling on the final one.',
      'Worked out gear ratios, steering direction, and pod offsets from the chassis center so all four pods agree.',
      'Programmed it in VEXcode: coordinated the steering and drive motor in each pod, mapped the controller to pod angle and wheel speed, and used the built-in motor encoders to track pod angle.',
      'Calibrated the gyro and used the Brain\u2019s inertial sensor for heading, then built odometry and motion control on top of the drivetrain.'
    ],
    details: [
      'Four independent pods, each with one drive motor and one steering motor (eight motors total).',
      'Sensing: motor encoders for pod angle, Brain inertial sensor for heading.',
      'Design path: SolidWorks first design, then about three VEX IQ pod iterations.',
      'Software: VEXcode. A standalone project outside any competition season.'
    ],
    media: [
      I('swerve-top', 'Final robot: four pods around the VEX IQ Brain'),
      V('swerve-top', 'Pods turning on the bench'),
      I('swerve-cad', 'First pod, modeled from scratch in SolidWorks'),
      I('swerve-explode', 'Exploded view of the SolidWorks pod'),
      I('swerve-pod', 'A pod built from VEX IQ parts'),
      I('swerve-motors', 'Eight smart motors, two per pod'),
      V('swerve-drive', 'Driving across the floor')
    ]
  },
  {
    id: 'vex', num: '03', title: 'VEX High Stakes Robot',
    short: 'Cut 4.5 lb while adding scoring capability. Arizona state champion and Worlds Judges Award.',
    meta: 'Team 8800T Desert Titans \u00B7 VRC High Stakes, 2024\u201325', tags: ['Competition', 'CAD', 'Fabrication', 'Controls'], focus: '50% 40%',
    outcome: 'Nearly every top team had solved the core scoring strategy, so our edge came from execution. Four major iterations took the robot from 17.3 lb to 12.8 lb, made it mechanically simpler, and still added new capability. We finished with the highest driver and autonomous skills scores in the state.',
    contrib: [
      'Scrapped an over-engineered three-ratchet, motor-sharing wall-stake arm that jammed and misaligned, and replaced it with a simpler, more reliable direct-drive dual-motor arm.',
      'Designed custom polycarbonate panels and nested them myself for CNC cutting, replacing much of the stock aluminum and steel.',
      'Weighed steel, aluminum, and nylon fasteners to choose swaps. With the panels and the simplification, total weight fell from 17.3 to 12.8 lb.',
      'Matched material to load: the intake started in aluminum (it bent on hits), moved to polycarbonate (too floppy), and ended as a mix with polycarbonate at the hit points and aluminum along the length.',
      'Added a pair of arms that steal rings from opposing robots in autonomous, so the smaller robot gained a capability instead of losing one.',
      'Coded odometry and PID control, and researched and simulated Monte Carlo localization (not deployed on the robot).'
    ],
    details: [
      'Arizona State Champion (Skills and Teamwork). VEX World Championship: division eliminations and the Judges Award.',
      'Challenge: score rings on mobile goals and stakes, control corners, and climb the ladder, all within the 18 x 24 x 36 in. sizing limit.'
    ],
    media: [
      I('vex-final', 'Final competition robot at the VEX World Championship'),
      V('vex-run-a', 'Match run'),
      I('vex-early', 'Earlier iteration (17.3 lb)'),
      I('vex-mid', 'Mid-season iteration'),
      I('vex-third', 'Third iteration'),
      I('vex-final2', 'Final iteration (12.8 lb)'),
      I('vex-detail', 'Final robot, close-up of the lift and intake'),
      I('vex-cad', 'CAD model beside the nested polycarbonate panel layout'),
      I('vex-nest', 'Panel nesting layout prepared for CNC cutting'),
      I('vex-cnc', 'CNC router cutting the polycarbonate panels'),
      V('vex-run-b', 'Another competition run')
    ]
  },
  {
    id: 'overunder', num: '04', title: 'VEX Over Under Robot',
    short: 'A dual hang that reaches the top tier of both the vertical and horizontal bars on one compact, lightweight robot.',
    meta: 'Team 8800T Desert Titans \u00B7 VRC Over Under, 2023\u201324', tags: ['Competition'], focus: '50% 50%',
    outcome: 'I engineered a dual hanging mechanism that combines a PTO-driven winch with a horizontal-bar lift, so one compact, lightweight robot can reach the top tier of both the vertical and horizontal bars. To my knowledge, no other team in the world had a robot that could do both. Fitting two different hangs onto one small robot, tightly and light, is the thing I am proudest of from VEX.',
    contrib: [
      'Engineered the dual hang: a PTO-driven winch together with a horizontal-bar lift, so the robot reaches the top tier of both bars.',
      'Packaged two completely different hanging mechanisms onto one compact, lightweight robot, which was the hardest part of the design.'
    ],
    details: [
      'Season: VRC Over Under, team 8800T Desert Titans.'
    ],
    media: []
  },
  {
    id: 'ftc', num: '05', title: 'FTC Shooter Robot',
    short: 'Dropped a sorting mechanism for a faster shooter that aims itself from vision and odometry.',
    meta: 'FTC Team 12767 Catholic Master Builders \u00B7 CAD / Designer', tags: ['Competition', 'CAD', 'Controls', 'Fabrication'], focus: '50% 30%',
    outcome: 'Robot 1.0 paired a color-sorting chamber with a straight-through shooting lane. Sorting added complexity without enough scoring benefit, so Robot 2.0 dropped it for a simpler, faster design. Its shooter corrects its own flywheel speed and hood angle from position and distance. The team earned the Reach Award and reached the Arizona state championship as a finalist.',
    contrib: [
      'Cut the sorting chamber between Robot 1.0 and 2.0: fewer moving parts, less weight, one fewer mid-match failure point, and a faster cycle time.',
      'Redesigned an S-shaped 3D-printed intake and shooter path as a simpler C-shape, cutting part count and making ball flow more predictable for the driver and autonomous.',
      'Streamlined the ball path to reduce friction at the funnel and flywheel contact points, improving shot speed and consistency and reducing backspin.',
      'Closed-loop aiming: PIDF flywheel control plus Limelight and AprilTag distance sensing and continuous odometry adjust flywheel speed and hood angle in real time.'
    ],
    details: [
      'Challenge: intake and shoot color-matched artifacts into a goal from variable distances in a 30 s auto and a 2 min driver period.',
      'Drive: mecanum, four GoBilda 435 RPM motors.',
      'Shooter: two 6000 RPM flywheel motors under PIDF control, with a custom 3D-printed hood positioned by a servo-driven V-gear.',
      'Sensing: Limelight with AprilTags, dual GoBilda dead wheels feeding a Pinpoint tracker, and dual REV distance sensors as a software hard stop against false shots.',
      'Also: surgical-tubing intake wheels on printed hex hubs, and carbon-fiber-reinforced printed bumpers.'
    ],
    media: [
      I('ftc-r2-field', 'Robot 2.0 with the adjustable hood'),
      V('ftc-match', 'Match footage'),
      I('ftc-r2-front', 'Robot 2.0 front: Limelight camera and tubing intake'),
      I('ftc-r2-side', 'Robot 2.0 side view'),
      I('ftc-r2-cad', 'Robot 2.0 CAD'),
      I('ftc-r2-cad-side', 'Robot 2.0 CAD, side view of the shooter'),
      I('ftc-gear', 'Printed herringbone gear on the hood drive'),
      I('ftc-r1-front', 'Robot 1.0 with the sorting chamber'),
      I('ftc-r1-cad', 'Robot 1.0 CAD'),
      I('ftc-r1-cad2', 'Robot 1.0 CAD, later revision')
    ]
  },
  {
    id: 'tentacle', num: '06', title: 'Tendon-Driven Tentacle',
    short: 'A low-cost 2D tentacle that bends 180\u00B0 in both directions and returns to zero.',
    meta: 'Self-directed research project', tags: ['Fabrication', 'Embedded', 'Controls'], focus: '50% 40%',
    outcome: 'A personal research project testing whether biologically inspired motion can come from distributed tendon actuation while staying practical to build and control. The 2D prototype bends up to 180\u00B0 in both directions and reliably returns to its zero position. A 3D version is the next step.',
    contrib: [
      'Iterated the backbone from triangular segments to a rectangular-prism, tube-like flexible spine.',
      'Ran a controlled TPU thickness study (0.10 to 0.30 in.) to balance flexibility against return-to-zero behavior, settling near 0.175 in.',
      'Worked out the chain from servo rotation to pulley circumference to tendon displacement to curvature, accounting for segment spacing, backbone stiffness, and pulley radius.',
      'Added a second servo and a new mount to even out tension between opposing tendons.'
    ],
    details: [
      'Electromechanics: Feetech STS3215 servo, Waveshare driver board, Freenove ESP32-S3, and a bench power supply. I wrote the firmware that drives and tests servo position control.',
      'Result: up to 180\u00B0 of bend in two directions with reliable return to zero.',
      'Next: characterize servo angle against bend and tip position, test tapered spines and segment spacing, then build the 3D version.'
    ],
    media: [
      I('tent-proto', '2D prototype wired to its test electronics'),
      V('tentacle', 'Prototype under servo control'),
      I('tent-cad', 'CAD of the segments'),
      I('tent-assembly', 'CAD assembly'),
      I('tent-tpu', 'TPU backbone test strips')
    ]
  },
  {
    id: 'so101', num: '07', title: 'SO-101 Robotic Arm',
    short: 'A six-servo arm with real-time control software and a wrist camera, built toward vision-guided tasks.',
    meta: 'Self-directed \u00B7 Python \u00B7 LeRobot \u00B7 Feetech servos', tags: ['Embedded', 'Controls'], focus: '50% 30%',
    outcome: 'I built, wired, and calibrated an SO-101 arm with six Feetech STS3215 servos, wrote a real-time keyboard controller for it, and added a wrist camera with live preview. It is the base for vision-guided tasks, and I am working toward sorting Legos by color and size with an open-source policy.',
    contrib: [
      'Printed the parts, wired six STS3215 servos on a 12 V bus, and set each motor ID one at a time before daisy-chaining them.',
      'Calibrated the arm with LeRobot so every joint reads in degrees from a saved middle position and the gripper reads 0 to 100.',
      'Wrote the controller in Python: real-time keyboard control of all six joints at 30 Hz, with adjustable speed, a one-key torque cut-off, and an optional live camera window.',
      'Debugged by isolation. When a bus adapter returned no data, an ESP32 test over the servo UART showed the motors and bus were fine, which pinned the fault on the adapter\u2019s USB path. I replaced it.',
      'Printed and mounted the official wrist-camera bracket with a 1080p camera, and wrote a camera-only preview script.'
    ],
    details: [
      'Hardware: SO-101 follower, six STS3215 servos at 12 V, Waveshare bus adapter, 1080p wrist camera with a 130\u00B0 lens.',
      'Software: Python 3.12 and LeRobot 0.7.0 on Windows, developed with Cursor.',
      'Live view is built with Tkinter and Pillow, because LeRobot requires the headless OpenCV build, which cannot open display windows.',
      'Next: record about 50 demonstrations of one task and train an ACT policy on the same arm.'
    ],
    media: [
      I('so101', 'SO-101 follower arm with wrist camera and overhead camera')
    ]
  },
  {
    id: 'rocket', num: '08', title: 'Rocket Flight Simulation',
    short: 'SolidWorks model, stability analysis, and a MATLAB flight simulation built on the real A8 thrust curve.',
    meta: 'CGCC engineering project \u00B7 SolidWorks \u00B7 MATLAB', tags: ['CAD', 'Analysis'], focus: '50% 50%',
    outcome: 'I took one rocket through a full analysis and documentation cycle: stability analysis, a MATLAB flight simulation built on the real A8 engine thrust curve, a failure-mode analysis, and manufacturing drawings. The rocket was not flown, so the simulation has not been validated against flight data.',
    contrib: [
      'Modeled the full assembly in SolidWorks and 3D-printed a prototype to check fit before committing to final materials.',
      'Ran an Euler (buckling and stability) analysis to confirm structural and flight stability.',
      'Replaced constant thrust with the real curve by approximating the A8 motor as a five-phase piecewise-linear model.',
      'Wrote a MATLAB Euler\u2019s-method simulation through burn, coast, and descent, including drag, air density, cross-sectional area, and gravity, to predict velocity and altitude.',
      'Completed a DFMEA and produced dimensioned manufacturing drawings.'
    ],
    details: [
      'Challenge: design a rocket for the highest possible trajectory under given constraints.',
      'Tools: SolidWorks, 3D printing, MATLAB.'
    ],
    media: [
      I('rocket-sw', 'SolidWorks model'),
      I('rocket-print', '3D-print prototype used for fit-checking'),
      I('rocket-thrust', 'A8 thrust curve: smooth data vs. the five-phase fit'),
      I('rocket-acc', 'Simulated acceleration'),
      I('rocket-vel', 'Simulated velocity'),
      I('rocket-height', 'Simulated height'),
      I('rocket-code', 'MATLAB simulation code')
    ]
  }
];
