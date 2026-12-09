export const CAMPUS_NODES = [
  { id: 'main_gate', name: 'Main Campus Gate', floor: 1, building: 'Gatehouse', type: 'exit', x: 80, y: 310, rooms: ['Security Desk', 'Visitor Info'] },
  { id: 'quad_plaza', name: 'Central Quad Plaza', floor: 1, building: 'Courtyard', type: 'hub', x: 250, y: 310, rooms: ['Flagpole', 'Student Kiosk'] },
  { id: 'admin_lobby', name: 'Admin & Registrar', floor: 1, building: 'Admin Hall', type: 'office', x: 250, y: 150, rooms: ['R-101 Registrar', 'R-102 Cashier', 'R-104 Dean'] },
  { id: 'library_g', name: 'Knowledge Library 1F', floor: 1, building: 'Library', type: 'study', x: 460, y: 140, rooms: ['L-101 Periodicals', 'L-105 Circulation'] },
  { id: 'eng_lobby', name: 'Engineering Lobby', floor: 1, building: 'STEM Wing', type: 'hub', x: 460, y: 310, rooms: ['E-101 Maker Hub', 'E-103 Robotics Bay'] },
  { id: 'cafeteria', name: 'Student Commons & Cafe', floor: 1, building: 'Commons', type: 'amenity', x: 250, y: 460, rooms: ['C-101 Food Hall', 'C-104 Clinic'] },
  { id: 'gym_exit', name: 'East Sports Gate', floor: 1, building: 'Gymnasium', type: 'exit', x: 700, y: 460, rooms: ['G-100 Court', 'East Exit'] },
  { id: 'sci_stairs', name: 'STEM Central Staircase', floor: 1, building: 'STEM Wing', type: 'stairs', x: 640, y: 310, rooms: ['Stairwell B'] },
  { id: 'elev_1f', name: 'North Elevator 1F', floor: 1, building: 'STEM Wing', type: 'elevator', x: 560, y: 220, rooms: ['Accessible Lift 1F'] },
  { id: 'elev_2f', name: 'North Elevator 2F', floor: 2, building: 'STEM Wing', type: 'elevator', x: 560, y: 220, rooms: ['Accessible Lift 2F'] },
  { id: 'sci_stairs_2f', name: 'STEM Upper Staircase', floor: 2, building: 'STEM Wing', type: 'stairs', x: 640, y: 310, rooms: ['Stairwell B 2F'] },
  { id: 'cs_lab_2f', name: 'CS & AI Research Lab', floor: 2, building: 'STEM Wing', type: 'lab', x: 740, y: 210, rooms: ['S-201 AI Lab', 'S-202 Cybersecurity'] },
  { id: 'robotics_2f', name: 'Robotics & IoT Studio', floor: 2, building: 'STEM Wing', type: 'lab', x: 740, y: 340, rooms: ['S-205 Embedded Lab', 'S-208 Drone Cage'] },
  { id: 'library_2f', name: 'Quiet Thesis Commons', floor: 2, building: 'Library', type: 'study', x: 420, y: 140, rooms: ['L-201 Thesis Pods', 'L-204 Archive'] }
];

export const CAMPUS_EDGES = [
  { from: 'main_gate', to: 'quad_plaza', dist: 45, accessible: true, note: 'Walk east along Main Promenade' },
  { from: 'quad_plaza', to: 'admin_lobby', dist: 40, accessible: true, note: 'Head north to Admin Hall ramp' },
  { from: 'quad_plaza', to: 'cafeteria', dist: 38, accessible: true, note: 'Walk south into Student Commons' },
  { from: 'quad_plaza', to: 'eng_lobby', dist: 55, accessible: true, note: 'Cross Central Quad to Engineering Lobby' },
  { from: 'admin_lobby', to: 'library_g', dist: 52, accessible: true, note: 'Take covered skywalk to Library 1F' },
  { from: 'library_g', to: 'elev_1f', dist: 32, accessible: true, note: 'Follow corridor to North Elevator 1F' },
  { from: 'eng_lobby', to: 'elev_1f', dist: 30, accessible: true, note: 'Enter North Lift alcove' },
  { from: 'eng_lobby', to: 'sci_stairs', dist: 42, accessible: true, note: 'Walk east down STEM Ground Corridor' },
  { from: 'eng_lobby', to: 'gym_exit', dist: 72, accessible: true, note: 'Take South Covered Walkway to Sports Gate' },
  { from: 'cafeteria', to: 'gym_exit', dist: 105, accessible: true, note: 'Walk east past Athletics Lawn' },
  { from: 'elev_1f', to: 'elev_2f', dist: 18, accessible: true, kind: 'elevator', note: 'Take North Elevator up to Floor 2' },
  { from: 'sci_stairs', to: 'sci_stairs_2f', dist: 12, accessible: false, kind: 'stairs', note: 'Climb STEM Central Staircase to Floor 2' },
  { from: 'elev_2f', to: 'library_2f', dist: 36, accessible: true, note: 'Head west to Quiet Thesis Commons 2F' },
  { from: 'elev_2f', to: 'cs_lab_2f', dist: 44, accessible: true, note: 'Follow 2F North Hallway to CS & AI Lab' },
  { from: 'sci_stairs_2f', to: 'cs_lab_2f', dist: 30, accessible: true, note: 'Turn northeast toward S-201 AI Lab' },
  { from: 'sci_stairs_2f', to: 'robotics_2f', dist: 28, accessible: true, note: 'Enter Robotics & IoT Studio wing' },
  { from: 'cs_lab_2f', to: 'robotics_2f', dist: 34, accessible: true, note: 'Walk south along 2F STEM Gallery' }
];
