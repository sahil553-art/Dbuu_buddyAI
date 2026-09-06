/**
 * DBUU Buddy & Official University App Prototype
 * Core Application Engine & AI Assistant
 */

(function () {
  'use strict';

  // ==========================================================================
  // DATA REPOSITORIES & KNOWLEDGE BASE
  // ==========================================================================

  const DBUU_DATA = {
    user: {
      name: 'Sahil Sharma',
      greeting: 'SAHIL',
      roll: 'DBUU/2023/BTECH/042',
      enrolment: '2301040889',
      course: 'B.Tech Computer Science & Engineering',
      sem: 'Semester IV · Section A',
      attendance: 82.14,
      cgpa: '8.4',
      type: 'Day Scholar'
    },

    places: {
      'exam-cell': {
        name: 'Exam Cell (COE Office)',
        sub: 'Block B, Ground Floor',
        desc: 'Controller of Examinations Office handles semester date-sheets, admit cards, marksheet verification, and revaluation forms.',
        timing: '10:00 AM – 5:00 PM (Mon to Sat)',
        directions: [
          'Enter through Main University Gate.',
          'Walk straight along the Central Boulevard past the flag post.',
          'Enter Block B through the main glass entrance.',
          'Take the left corridor on the Ground Floor; Exam Cell is Room 104.'
        ]
      },
      'admin-block': {
        name: 'Administration Block',
        sub: 'Admin Complex, Ground Floor',
        desc: 'Student Administration handles Bonafide certificates, fee counter, admission verification, and registrar services.',
        timing: '10:00 AM – 4:00 PM (Mon to Fri)',
        directions: [
          'Located directly opposite the University Central Fountain.',
          'Walk up the main stairs into the reception lobby.',
          'Counters 1-3 handle Student Certificates & Bonafide.',
          'Counter 4 handles Fee Receipts & Accounts.'
        ]
      },
      'academic-block': {
        name: 'Academic Block (School of Computing)',
        sub: 'Block A & B, Floors 1–3',
        desc: 'Contains CSE lecture halls, AI/ML Labs, Computer Center, and Faculty & HOD cabins.',
        timing: '8:45 AM – 4:30 PM (Mon to Sat)',
        directions: [
          'Pass the Admin block towards the north-west quadrant.',
          'Labs 1-4 are on Ground Floor; Lecture rooms 201-208 on 2nd Floor.',
          'HOD CSE Office is Room 210, 2nd Floor.'
        ]
      },
      'library': {
        name: 'Central Knowledge Center (Library)',
        sub: 'Block C, 1st & 2nd Floor',
        desc: 'Houses 50,000+ volumes, digital IEEE/Springer journals, study carrels, and discussion rooms.',
        timing: '8:00 AM – 8:00 PM (Everyday)',
        directions: [
          'Cross the Central Lawn towards Block C.',
          'Take the staircase to the 1st Floor entrance.',
          'Scan your student ID barcode at the electronic turnstile.'
        ]
      },
      'hostel': {
        name: 'DBUU Hostel Directory',
        sub: 'Boys: BH1–BH4  |  Girls: GH1–GH2',
        desc: 'Chief Warden Office: BH3, Room 001, Ground Floor. BH means Boys Hostel; GH means Girls Hostel.',
        timing: 'Hostel gate closing time: 9:30 PM',
        directions: [
          'Go to BH3, Room 001 on the Ground Floor for the Chief Warden Office.',
          'For a block-specific issue, contact the warden assigned to your hostel.',
          'Exact hostel block map directions can be added after mapping the campus.'
        ]
      },
      'cafeteria': {
        name: 'Student Cafeteria & Food Court',
        sub: 'Central Campus Hub',
        desc: 'Spacious multi-cuisine food court serving fresh snacks, meals, juices, and hot beverages.',
        timing: '8:30 AM – 7:30 PM (All days)',
        directions: [
          'Situated adjacent to the Basketball & Badminton courts.',
          'Multiple food stalls and indoor/outdoor seating available.'
        ]
      },
      'medical': {
        name: 'Campus Health Center (Medical Room)',
        sub: 'Near Girls Hostel (GH1)',
        desc: 'Resident medical officer, first-aid beds, emergency medications, and 24/7 on-campus ambulance.',
        timing: '24 Hours Open (Emergency Hotline: 108 / +91-9105057111)',
        directions: [
          'Head towards North Campus residential area.',
          'Located in the ground-floor wing next to Girls Hostel GH1.',
          'Direct ambulance bay and emergency entrance facing the main ring road.'
        ]
      },
      'accounts': {
        name: 'Accounts & Fee Section',
        sub: 'Admin Block, Ground Floor · Counters 4 & 5',
        desc: 'Handles semester tuition fees, bus fee passes, hostel deposits, fee receipts, and no-dues verification.',
        timing: '10:00 AM – 3:30 PM (Mon to Fri)',
        directions: [
          'Enter Admin Block lobby through the main glass doors.',
          'Proceed straight to the front service counter.',
          'Counters 4 and 5 are designated for Student Accounts & Cash/Card transactions.'
        ]
      }
    },

    contacts: {
      exam: {
        title: 'Controller of Examinations',
        office: 'Examination Cell, Admin Block',
        phone: '0135-2694200 / +91-9258126944',
        tel: 'tel:01352694200',
        email: 'coe@dbuu.ac.in',
        timing: '10:00 AM – 5:00 PM (Mon to Sat)',
        placeId: 'exam-cell'
      },
      admin: {
        title: 'Student Administration & Registrar',
        office: 'Admin Block, Ground Floor (Counter 2)',
        phone: '+91-9105057123',
        tel: 'tel:+919105057123',
        email: 'registrar@dbuu.ac.in',
        timing: '10:00 AM – 4:00 PM (Mon to Fri)',
        placeId: 'admin-block'
      },
      hostel: {
        title: 'Chief Warden: Mr Sundar Lal Saini',
        office: 'BH3, Room No. 001, Ground Floor',
        phone: '+91-9105057487',
        tel: 'tel:+919105057487',
        email: 'chiefwarden@dbuu.ac.in',
        timing: 'Hostel gate closes at 9:30 PM',
        placeId: 'hostel'
      },
      transport: {
        title: 'Transport In-charge (Bus Routes)',
        office: 'Transport Desk, Gate No. 2',
        phone: '+91-9045599805',
        tel: 'tel:+919045599805',
        email: 'transport@dbuu.ac.in',
        timing: '7:30 AM – 6:00 PM (Mon to Sat)',
        placeId: 'admin-block'
      },
      erp: {
        title: 'ERP & Student Portal Support',
        office: 'Computer Center, Academic Block B',
        phone: '+91-9105057138',
        tel: 'tel:+919105057138',
        email: 'head.erp@dbuu.ac.in',
        timing: '9:30 AM – 5:00 PM (Mon to Sat)',
        placeId: 'academic-block'
      },
      fees: {
        title: 'Accounts & Fee Section',
        office: 'Admin Block, Counter 4 & 5',
        phone: '1800 103 4049 (Ext 104)',
        tel: 'tel:18001034049',
        email: 'accounts@dbuu.ac.in',
        timing: '10:00 AM – 3:30 PM (Mon to Fri)',
        placeId: 'admin-block'
      },
      ragging: {
        title: 'Anti-Ragging Squad & Proctor Office',
        office: 'Chief Proctor Office, Admin Block 1st Floor',
        phone: '1800 180 5522 (National) / +91-9105057123',
        tel: 'tel:18001805522',
        email: 'proctor@dbuu.ac.in',
        timing: '24x7 Emergency Helpline',
        placeId: 'admin-block'
      },
      medical: {
        title: 'Campus Medical Room & Ambulance',
        office: 'Health Center, Near Girls Hostel',
        phone: '+91-9105057111 / 108',
        tel: 'tel:+919105057111',
        email: 'medical@dbuu.ac.in',
        timing: '24x7 Medical Officer on duty',
        placeId: 'hostel'
      }
    },

    procedures: {
      bonafide: {
        title: 'Bonafide Certificate',
        sub: 'Step-by-step application guide',
        fee: '₹100 (Payable at Counter or ERP)',
        turnaround: '2 to 3 Working Days',
        office: 'Student Administration Office, Admin Block',
        docs: [
          'Photocopy of University Student ID Card',
          'Latest Semester Fee Receipt / Clearance Slip',
          'Application form stating purpose (Bank loan, Passport, Visa, Internship, Bus concession)'
        ],
        steps: [
          'Collect the Bonafide Application form from Admin Counter 2 or download it from ERP.',
          'Fill in your Name, Enrolment Number, Course, Semester, and exact purpose.',
          'Get signature/endorsement from your Department HOD or Class Mentor.',
          'Submit the signed form at Admin Block Ground Floor along with fee receipt.',
          'Collect your stamped Bonafide Certificate after 48 hours.'
        ]
      },
      'id-card': {
        title: 'Duplicate ID Card Re-issue',
        sub: 'Procedure for lost or damaged student ID cards',
        fee: '₹200 for re-issuance',
        turnaround: '3 to 5 Working Days',
        office: 'Security & ERP Cell, Admin Block',
        docs: [
          'Lost report / undertaking form or damaged original card',
          'Recent passport size photograph in university uniform',
          'Admission confirmation letter or fee slip'
        ],
        steps: [
          'Report lost ID card to the Campus Security Office.',
          'Pay duplicate card fee (₹200) at Accounts Counter.',
          'Submit the application and photo at ERP Cell Desk in Block B.',
          'Biometric verification will be confirmed.',
          'Collect your new smart RFID ID card within 5 days.'
        ]
      },
      leave: {
        title: 'Student Leave Application',
        sub: 'Procedure & rules for official leave',
        fee: 'Free of charge',
        turnaround: 'Same day approval',
        office: 'Department HOD Office & Class Teacher',
        docs: [
          'Leave Application written in prescribed format',
          'Medical Certificate (if applying on medical grounds for > 2 days)',
          'Parent consent letter / email for hostellers'
        ],
        steps: [
          'Write application stating exact leave dates and reason.',
          'Submit to your Class Counselor/Mentor for initial recommendation.',
          'Obtain final approval stamp from Department HOD.',
          'For hostellers: Submit copy of approved leave to Hostel Warden before campus exit.'
        ]
      },
      scholarship: {
        title: 'Scholarship Application',
        sub: 'Merit, Domicile & Government financial assistance',
        fee: 'Free',
        turnaround: 'Annual cycle (August – November)',
        office: 'Scholarship Desk, Admin Block 1st Floor',
        docs: [
          'Uttarakhand Domicile Certificate (for state quota)',
          'Family Income Certificate issued by Tehsildar',
          '10th, 12th, and previous semester marksheets',
          'Student Aadhaar card linked with bank account'
        ],
        steps: [
          'Register on National Scholarship Portal (NSP) or State Portal.',
          'Submit physical printout with verified documents to University Scholarship Cell.',
          'Institutional verification will be performed within 7 days.'
        ]
      },
      hostel: {
        title: 'Hostel Information & Allotment',
        sub: 'Block contacts and the Chief Warden Office',
        fee: 'To be confirmed with the Hostel Office',
        turnaround: 'To be confirmed with the Hostel Office',
        office: 'Chief Warden Office, BH3, Room No. 001, Ground Floor',
        docs: [
          'Required documents: to be confirmed with the Hostel Office',
          'Keep your student and hostel details ready when you contact the office'
        ],
        steps: [
          'Contact the Chief Warden Office in BH3, Room 001.',
          'For a block issue, contact the warden assigned to that block.',
          'Confirm the official allotment process, fee and required documents before applying.'
        ]
      },
      fee: {
        title: 'Semester Fee Payment',
        sub: 'Payment methods, installments and receipts',
        fee: 'As per course curriculum',
        turnaround: 'Instant digital receipt',
        office: 'Online via ERP Portal or Accounts Counter (Admin Block)',
        docs: [
          'Student ERP Login Credentials',
          'Debit Card / Credit Card / NetBanking / UPI or Demand Draft in favor of DBUU'
        ],
        steps: [
          'Login to student portal at erp.dbuu.ac.in using your enrolment number.',
          'Navigate to "Fee Payment" tab & verify dues.',
          'Choose payment gateway (Razorpay / PayU) or pay via DD at Counter.',
          'Download and save the generated official PDF fee receipt.'
        ]
      }
    },

    timetables: {
      Mon: [
        { time: '09:00 AM – 10:00 AM', type: 'Lecture', title: 'Database Management Systems', room: 'Room 301, Block B', prof: 'Prof. Anjali Negi', status: 'done' },
        { time: '10:00 AM – 11:00 AM', type: 'Lecture', title: 'Design & Analysis of Algorithms', room: 'Room 204, Block B', prof: 'Prof. Rajesh Sharma', status: 'active', isLive: true },
        { time: '11:15 AM – 01:15 PM', type: 'Practical Lab', title: 'Operating Systems Lab', room: 'Lab 4, Computer Center, Ground Floor', prof: 'Er. Sandeep Rawat', status: 'upcoming', isLab: true },
        { time: '01:15 PM – 02:00 PM', type: 'Break', title: '🍱 Lunch Break · Cafeteria & Ground', room: 'Campus Hub', isLunch: true },
        { time: '02:00 PM – 03:00 PM', type: 'Lecture', title: 'Software Engineering', room: 'Room 204, Block B', prof: 'Dr. P.K. Rawat', status: 'upcoming' }
      ],
      Tue: [
        { time: '09:00 AM – 10:00 AM', type: 'Lecture', title: 'Computer Networks', room: 'Room 301, Block B', prof: 'Dr. Arvind Verma', status: 'upcoming' },
        { time: '10:00 AM – 11:00 AM', type: 'Lecture', title: 'Theory of Computation', room: 'Room 301, Block B', prof: 'Prof. Vikas Joshi', status: 'upcoming' },
        { time: '11:15 AM – 01:15 PM', type: 'Practical Lab', title: 'Database Systems Lab', room: 'Lab 2, Block B', prof: 'Prof. Anjali Negi', status: 'upcoming', isLab: true },
        { time: '01:15 PM – 02:00 PM', type: 'Break', title: '🍱 Lunch Break · Cafeteria', room: 'Campus Hub', isLunch: true },
        { time: '02:00 PM – 04:00 PM', type: 'Lecture', title: 'Full Stack Web Dev Workshop', room: 'Seminar Hall 1', prof: 'Industry Guest Faculty', status: 'upcoming' }
      ],
      Wed: [
        { time: '09:00 AM – 10:00 AM', type: 'Lecture', title: 'Design & Analysis of Algorithms', room: 'Room 204, Block B', prof: 'Prof. Rajesh Sharma', status: 'upcoming' },
        { time: '10:00 AM – 11:00 AM', type: 'Lecture', title: 'Software Engineering', room: 'Room 204, Block B', prof: 'Dr. P.K. Rawat', status: 'upcoming' },
        { time: '11:15 AM – 01:15 PM', type: 'Practical Lab', title: 'Python for AI Lab', room: 'AI Lab, Block A', prof: 'Dr. Neha Garg', status: 'upcoming', isLab: true },
        { time: '01:15 PM – 02:00 PM', type: 'Break', title: '🍱 Lunch Break · Cafeteria', room: 'Campus Hub', isLunch: true },
        { time: '02:00 PM – 03:00 PM', type: 'Tutorial', title: 'Discrete Mathematics', room: 'Room 102, Block B', prof: 'Prof. M.S. Bisht', status: 'upcoming' }
      ],
      Thu: [
        { time: '09:00 AM – 10:00 AM', type: 'Lecture', title: 'Operating Systems', room: 'Room 204, Block B', prof: 'Er. Sandeep Rawat', status: 'upcoming' },
        { time: '10:00 AM – 11:00 AM', type: 'Lecture', title: 'Computer Networks', room: 'Room 301, Block B', prof: 'Dr. Arvind Verma', status: 'upcoming' },
        { time: '11:15 AM – 01:15 PM', type: 'Practical Lab', title: 'Algorithms Coding Lab', room: 'Computer Center Lab 1', prof: 'Prof. Rajesh Sharma', status: 'upcoming', isLab: true },
        { time: '01:15 PM – 02:00 PM', type: 'Break', title: '🍱 Lunch Break', room: 'Campus Hub', isLunch: true },
        { time: '02:00 PM – 03:30 PM', type: 'Activity', title: 'Mentor Counselling & PDP', room: 'Room 204, Block B', prof: 'Dr. Arvind Verma', status: 'upcoming' }
      ],
      Fri: [
        { time: '09:00 AM – 10:00 AM', type: 'Lecture', title: 'Database Management Systems', room: 'Room 301, Block B', prof: 'Prof. Anjali Negi', status: 'upcoming' },
        { time: '10:00 AM – 11:00 AM', type: 'Lecture', title: 'Theory of Computation', room: 'Room 301, Block B', prof: 'Prof. Vikas Joshi', status: 'upcoming' },
        { time: '11:15 AM – 01:15 PM', type: 'Project', title: 'Minor Project Evaluation', room: 'Project Lab 3', prof: 'All Project Mentors', status: 'upcoming', isLab: true },
        { time: '01:15 PM – 02:00 PM', type: 'Break', title: '🍱 Lunch Break', room: 'Campus Hub', isLunch: true },
        { time: '02:00 PM – 04:00 PM', type: 'Activity', title: 'Sports & Club Activities', room: 'Sports Complex', status: 'upcoming' }
      ],
      Sat: [
        { time: '09:30 AM – 11:30 AM', type: 'Seminar', title: 'Industry Expert Tech Talk', room: 'Central Auditorium', prof: 'Guest Speaker', status: 'upcoming' },
        { time: '11:45 AM – 01:15 PM', type: 'Lab', title: 'Competitive Programming Contest', room: 'Lab 4', prof: 'Coding Club Leads', status: 'upcoming', isLab: true }
      ]
    }
  };

  // ==========================================================================
  // NAVIGATION & STATE MANAGEMENT
  // ==========================================================================

  let currentScreen = 'screen-home';
  const historyStack = ['screen-home'];

  function navigateTo(screenId, pushHistory = true) {
    if (!screenId) return;
    if (!screenId.startsWith('screen-')) {
      screenId = 'screen-' + screenId;
    }

    const targetScreen = document.getElementById(screenId);
    if (!targetScreen) {
      console.warn(`Screen ${screenId} not found`);
      return;
    }

    if (currentScreen === screenId) return;

    if (pushHistory) {
      historyStack.push(screenId);
    }

    // Deactivate all screens
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    targetScreen.classList.add('active');
    currentScreen = screenId;

    // Manage status bar color
    const statusBar = document.getElementById('statusBar');
    if (screenId === 'screen-home') {
      statusBar.classList.remove('light-theme');
    } else {
      statusBar.classList.add('light-theme');
    }

    // Scroll to top of the screen
    const scrollContainer = targetScreen.querySelector('.screen-scroll');
    if (scrollContainer) scrollContainer.scrollTop = 0;

    // If opening Places screen, default to "Where to Go" directory view
    if (screenId === 'screen-places' && typeof setPlacesMode === 'function') {
      setPlacesMode('directory');
    }

    // Update Bottom Nav active state
    updateBottomNavState(screenId);
  }

  function goBack() {
    if (historyStack.length > 1) {
      historyStack.pop(); // Pop current
      const prev = historyStack[historyStack.length - 1];
      navigateTo(prev, false);
    } else {
      navigateTo('screen-home', false);
    }
  }

  function updateBottomNavState(screenId) {
    const bottomNav = document.getElementById('bottomNav');
    if (!bottomNav) return;

    bottomNav.querySelectorAll('.nav-tab').forEach(tab => {
      const dest = 'screen-' + tab.dataset.go;
      if (dest === screenId) {
        tab.classList.add('active');
      } else if (screenId === 'screen-buddy-home' || screenId === 'screen-chat' || screenId === 'screen-places' || screenId === 'screen-procedures' || screenId === 'screen-contacts' || screenId === 'screen-updates') {
        // Keep Home highlighted if within DBUU Buddy sub-features
        if (tab.dataset.go === 'home') tab.classList.add('active');
        else tab.classList.remove('active');
      } else {
        tab.classList.remove('active');
      }
    });
  }

  // ==========================================================================
  // TOAST UTILITY
  // ==========================================================================

  function showToast(message) {
    const toast = document.getElementById('appToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  // ==========================================================================
  // MODAL UTILITY (For Procedures & Route Directions)
  // ==========================================================================

  const detailModal = document.getElementById('detailModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function openModal(title, contentHtml) {
    if (!detailModal) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = contentHtml;
    detailModal.classList.add('open');
  }

  function closeModal() {
    if (!detailModal) return;
    detailModal.classList.remove('open');
  }

  if (modalCloseBtn) {
    modalCloseBtn.onclick = closeModal;
  }
  if (detailModal) {
    detailModal.onclick = (e) => {
      if (e.target === detailModal) closeModal();
    };
  }

  // Show Procedure Detail in Modal
  function showProcedureDetail(procId) {
    const proc = DBUU_DATA.procedures[procId];
    if (!proc) return;

    const html = `
      <div style="margin-bottom: 12px;">
        <span style="font-size: 11px; font-weight: 800; color: #003366; background: #eaf2fc; padding: 3px 8px; border-radius: 4px;">OFFICIAL PROCESS</span>
        <h4 style="font-size: 18px; font-weight: 800; color: #003366; margin: 8px 0 4px;">${proc.title}</h4>
        <p style="font-size: 12.5px; color: #64748b;">${proc.sub}</p>
      </div>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; margin-bottom: 14px; font-size: 12px;">
        <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
          <span style="color:#64748b;">Processing Fee:</span>
          <strong style="color:#003366;">${proc.fee}</strong>
        </div>
        <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
          <span style="color:#64748b;">Expected Turnaround:</span>
          <strong style="color:#003366;">${proc.turnaround}</strong>
        </div>
        <div style="display:flex; justify-content:space-between;">
          <span style="color:#64748b;">Submission Counter:</span>
          <strong style="color:#003366; text-align:right;">${proc.office}</strong>
        </div>
      </div>

      <h5 style="font-size: 13px; font-weight: 800; color: #1e293b; margin-bottom: 8px;">Documents Checklist:</h5>
      <ul style="padding-left: 18px; margin-bottom: 14px; font-size: 12px; color: #475569; line-height: 1.5;">
        ${proc.docs.map(d => `<li style="margin-bottom: 4px;">${d}</li>`).join('')}
      </ul>

      <h5 style="font-size: 13px; font-weight: 800; color: #1e293b; margin-bottom: 8px;">Application Steps:</h5>
      <div class="modal-step-list">
        ${proc.steps.map((s, idx) => `
          <div class="modal-step-item">
            <div class="step-num">${idx + 1}</div>
            <div class="step-text">
              <p>${s}</p>
            </div>
          </div>
        `).join('')}
      </div>

      <button class="btn-primary-block" style="margin-top: 14px;" onclick="window.appShowToast('Application form template downloaded to device!')">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.3" style="width:18px;height:18px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        <span>Download Application Form</span>
      </button>
    `;

    openModal(proc.title, html);
  }

  // Show Directions in Modal
  function showDirectionsModal(placeId) {
    const place = DBUU_DATA.places[placeId];
    if (!place) return;

    const html = `
      <div style="margin-bottom: 12px;">
        <span style="font-size: 11px; font-weight: 800; color: #003366; background: #eaf2fc; padding: 3px 8px; border-radius: 4px;">CAMPUS NAVIGATION</span>
        <h4 style="font-size: 18px; font-weight: 800; color: #003366; margin: 8px 0 4px;">Directions to ${place.name}</h4>
        <p style="font-size: 12.5px; color: #64748b;">${place.sub}</p>
      </div>

      <div style="background: #eaf2fc; border-radius: 8px; padding: 10px 12px; margin-bottom: 14px; font-size: 12px; color: #003366; font-weight: 600;">
        🕒 Operational Hours: ${place.timing}
      </div>

      <p style="font-size: 12.5px; color: #334155; margin-bottom: 12px; line-height: 1.4;">${place.desc}</p>

      <h5 style="font-size: 13px; font-weight: 800; color: #1e293b; margin-bottom: 10px;">Step-by-Step Walking Path:</h5>
      <div class="modal-step-list">
        ${place.directions.map((step, idx) => `
          <div class="modal-step-item">
            <div class="step-num">${idx + 1}</div>
            <div class="step-text"><p>${step}</p></div>
          </div>
        `).join('')}
      </div>

      <button class="btn-primary-block" style="margin-top: 14px;" onclick="window.appCloseModal(); window.appGoTo('places');">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.3" style="width:18px;height:18px;"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
        <span>View on Campus Map</span>
      </button>
    `;

    openModal('Route Navigation', html);
  }

  // Expose helpers globally for inline onclick
  window.appShowToast = showToast;
  window.appCloseModal = closeModal;
  window.appGoTo = navigateTo;

  // ==========================================================================
  // DBUU BUDDY AI ENGINE (Conversational Q&A + Rich Action Responses)
  // ==========================================================================

  const chatMessages = document.getElementById('chatMessages');
  const chatTextInput = document.getElementById('chatTextInput');
  const chatSendBtn = document.getElementById('chatSendBtn');
  const clearChatBtn = document.getElementById('clearChatBtn');
  const chatTypingRow = document.getElementById('chatTypingRow');

  function getCurrentTimeString() {
    const d = new Date();
    let hours = d.getHours();
    const minutes = d.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${hours}:${minutes} ${ampm}`;
  }

  function addUserMessage(text) {
    if (!chatMessages) return;
    const timeStr = getCurrentTimeString();
    const row = document.createElement('div');
    row.className = 'chat-row user-row';
    row.innerHTML = `
      <div class="chat-bubble user-bubble">
        <p>${escapeHtml(text)}</p>
        <div class="bubble-meta">${timeStr} <span class="read-ticks">✓✓</span></div>
      </div>
    `;
    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleActionClick(type, val) {
    if (type === 'procedure') {
      showProcedureDetail(val);
    } else if (type === 'place-dir') {
      showDirectionsModal(val);
    } else if (type === 'place-map') {
      navigateTo('places');
      setPlacesMode('map');
      focusPlaceOnMap(val);
    } else if (type === 'places-dir') {
      navigateTo('places');
      setPlacesMode('directory');
    } else if (type === 'contact') {
      navigateTo('contacts');
      selectContactCategory(val);
    } else if (type === 'contacts') {
      navigateTo('contacts');
    } else if (type === 'timetable') {
      navigateTo('timetable');
    }
  }

  function addBotMessage(responseObj) {
    if (!chatMessages) return;
    const row = document.createElement('div');
    row.className = 'chat-row bot-row';

    let actionButtonsHtml = '';
    if (responseObj.actions && responseObj.actions.length > 0) {
      actionButtonsHtml = `
        <p class="action-prompt">What would you like to do?</p>
        <div class="rich-actions-list">
          ${responseObj.actions.map(act => `
            <button class="rich-action-btn" data-act-type="${act.type}" data-act-val="${act.val || ''}">
              ${act.icon || '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>'}
              <span>${act.label}</span>
            </button>
          `).join('')}
        </div>
      `;
    }

    let metaCardHtml = '';
    if (responseObj.location || responseObj.timing) {
      metaCardHtml = `
        <div class="info-meta-card">
          ${responseObj.location ? `
            <div class="meta-line">
              <svg viewBox="0 0 24 24" fill="none" stroke="#003366" stroke-width="2"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>${responseObj.location}</span>
            </div>
          ` : ''}
          ${responseObj.timing ? `
            <div class="meta-line">
              <svg viewBox="0 0 24 24" fill="none" stroke="#003366" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>${responseObj.timing}</span>
            </div>
          ` : ''}
        </div>
      `;
    }

    row.innerHTML = `
      <div class="bot-avatar-tiny">
        <div class="robot-face nano">
          <div class="robot-head">
            <div class="robot-eyes"><span class="eye"></span><span class="eye"></span></div>
          </div>
        </div>
      </div>
      <div class="chat-bubble bot-bubble">
        <p class="bot-primary-text">${responseObj.text}</p>
        ${metaCardHtml}
        ${actionButtonsHtml}
      </div>
    `;

    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Bind action buttons for this bot bubble
    row.querySelectorAll('.rich-action-btn').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const type = btn.dataset.actType;
        const val = btn.dataset.actVal;
        handleActionClick(type, val);
      };
    });
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // Comprehensive Bot Reasoning & NLP Engine
  function generateBotResponse(query) {
    const q = query.toLowerCase().trim();
    const compactQ = q.replace(/[^a-z0-9]/g, '');

    // 1. Hostel block wardens check (BH1–BH4, GH1–GH2)
    const hostelWardens = {
      bh1: { block: 'BH1 (Boys Hostel)', wardens: 'Narendra Khatri & Vipin Kumar', phones: '+91-9105057115, +91-7351765495' },
      bh2: { block: 'BH2 (Boys Hostel)', wardens: 'Puneet Tyagi & Arvind Kumar', phones: '+91-6395255050, +91-9105057113' },
      bh3: { block: 'BH3 (Boys Hostel)', wardens: 'Aashish Kumar & Monu Kumar', phones: '+91-7351536484, +91-9105057846' },
      bh4: { block: 'BH4 (Boys Hostel)', wardens: 'Rajveer Singh', phones: '+91-7505974434' },
      gh1: { block: 'GH1 (Girls Hostel)', wardens: 'Savitri Devi & Nimra Devi', phones: '+91-9105057112, +91-8218412672' },
      gh2: { block: 'GH2 (Girls Hostel)', wardens: 'Ms. Chandrakala', phones: '+91-8273448368' }
    };
    const hostelKey = Object.keys(hostelWardens).find(key => compactQ.includes(key));
    if (hostelKey && (q.includes('warden') || q.includes('hostel') || q.includes('contact') || q.includes('who') || q.includes('number'))) {
      const hostel = hostelWardens[hostelKey];
      return {
        text: `<strong>${hostel.block}</strong><br>Assigned Warden(s): <strong>${hostel.wardens}</strong><br>Contact Phone(s): <strong>${hostel.phones}</strong>`,
        location: 'Chief Warden Office: BH3, Room No. 001, Ground Floor',
        timing: 'Hostel Gate Curfew: 9:30 PM Strictly',
        actions: [
          {
            type: 'contact', val: 'hostel', label: 'Open Hostel Directory',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>'
          },
          {
            type: 'place-dir', val: 'hostel', label: 'Walking Directions to Hostel',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>'
          }
        ]
      };
    }

    // 2. Greetings & Salutations
    if (/^(hi|hello|hey|hola|namaste|morning|good morning|afternoon|good afternoon|evening|good evening|sahil|sup|yo)\b/i.test(q) || q === 'hi' || q === 'hello' || q === 'hey' || q === 'help') {
      return {
        text: `Hello Sahil! 👋 I am <strong>DBUU Buddy</strong>, your official university AI assistant.<br><br>As a fresher or existing student, you can ask me:
• <strong>"Where to go?"</strong> — explore departments, labs, libraries & food
• <strong>"Who to contact?"</strong> — official helplines & warden phones
• <strong>"Bonafide certificate"</strong> or <strong>"Lost ID card"</strong> — procedures & forms
• <strong>"Timetable"</strong> — your live classes & room locations
• <strong>"Bus routes"</strong> or <strong>"Fee payment"</strong> — transport & accounts guidelines`,
        location: 'Dev Bhoomi Uttarakhand University Campus, Manduwala',
        timing: 'AI Assistant Active 24x7',
        actions: [
          {
            type: 'places-dir', label: '🗺️ Where to Go? (Directory)',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>'
          },
          {
            type: 'contacts', label: '☎️ Who to Contact?',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
          },
          {
            type: 'timetable', label: '📅 View Today Schedule',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
          }
        ]
      };
    }

    // 3. "Where to go?" / Campus Navigation & Discovery
    if (q.includes('where to go') || q.includes('where do i go') || q.includes('where can i go') || q.includes('find place') || q.includes('find a place') || q.includes('places') || q.includes('explore campus') || q.includes('campus tour') || q.includes('map')) {
      return {
        text: `Looking for where to go on campus? DBUU campus has dedicated blocks for engineering, computing, administration, student living, and recreation:
• <strong>Academic Block A & B:</strong> School of Computing (CSE), Engineering labs & classrooms
• <strong>Block C:</strong> Central Knowledge Center (Central Library & Digital Hub)
• <strong>Admin Block:</strong> Registrar, Bonafide counters, Accounts & Fee sections
• <strong>Central Hub:</strong> Cafeteria, Nescafe kiosk, and Sports arena
• <strong>Hostel Zone:</strong> Boys Hostels (BH1–BH4) & Girls Hostels (GH1–GH2)`,
        location: 'DBUU Campus, Chakrata Road, Manduwala',
        timing: 'Academic Hours: 8:45 AM – 4:30 PM',
        actions: [
          {
            type: 'places-dir', label: 'Open "Where to Go" Directory',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>'
          },
          {
            type: 'place-map', val: 'academic-block', label: 'View Interactive Campus Map',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/></svg>'
          }
        ]
      };
    }

    // 4. "Who to contact?" / Helplines & Official Contacts
    if (q.includes('who to contact') || q.includes('whom to contact') || q.includes('contact') || q.includes('phone') || q.includes('helpline') || q.includes('emergency number') || q.includes('call') || q.includes('email id')) {
      return {
        text: `Here are the official contact numbers and helplines for DBUU:
• <strong>Student Admin & Registrar:</strong> +91-9105057123 / registrar@dbuu.ac.in
• <strong>Examination Cell (COE):</strong> 0135-2694200 / coe@dbuu.ac.in
• <strong>Chief Hostel Warden:</strong> +91-9105057487 (BH3, Room 001)
• <strong>Campus Health & Ambulance:</strong> +91-9105057111 / 108 (24x7)
• <strong>Bus & Transport Desk:</strong> +91-9045599805 (Gate 2)
• <strong>ERP & Student Portal:</strong> +91-9105057138 / head.erp@dbuu.ac.in
• <strong>Anti-Ragging Helpline:</strong> 1800 180 5522 (National Toll-Free)`,
        location: 'Student Administration & Helpline Wing',
        timing: 'General Offices: 10:00 AM – 4:00 PM (Emergency 24x7)',
        actions: [
          {
            type: 'contacts', label: 'Open Contact Directory',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
          },
          {
            type: 'contact', val: 'ragging', label: 'Anti-Ragging Squad Details',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
          }
        ]
      };
    }

    // 5. Central Library / Books / Journals / Reading Space
    if (q.includes('library') || q.includes('book') || q.includes('study') || q.includes('reading') || q.includes('journal') || q.includes('ieee') || q.includes('springer')) {
      return {
        text: `The <strong>Central Knowledge Center (Library)</strong> is located in Block C across the 1st & 2nd floors.
• Over 50,000 reference books and subject textbooks
• High-speed digital terminals for IEEE, Elsevier & Springer access
• Air-conditioned silent reading rooms & group discussion halls
• Access with your smart RFID student ID card turnstile tap`,
        location: 'Block C, 1st & 2nd Floor',
        timing: '8:00 AM – 8:00 PM (Everyday including weekends)',
        actions: [
          {
            type: 'place-dir', val: 'library', label: 'Get Walking Directions',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>'
          },
          {
            type: 'place-map', val: 'library', label: 'View Library on Map',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/></svg>'
          }
        ]
      };
    }

    // 6. School of Computing / CSE Labs / HOD
    if (q.includes('cse') || q.includes('computer science') || q.includes('computing') || q.includes('lab') || q.includes('hod') || q.includes('coding') || q.includes('programming') || q.includes('software')) {
      return {
        text: `The <strong>School of Computing (CSE Department)</strong> is located across Blocks A & B:
• <strong>Computer Labs 1–4:</strong> Block B, Ground Floor (AI/ML Lab, Cloud Lab, Data Structures Lab)
• <strong>Lecture Rooms:</strong> Rooms 201–208 on 2nd Floor
• <strong>HOD CSE Office:</strong> Room 210, 2nd Floor, Block B
• <strong>Faculty Cabins:</strong> 3rd Floor corridors`,
        location: 'Block A & B (HOD Office: Room 210, 2nd Floor)',
        timing: '8:45 AM – 4:30 PM (Mon to Sat)',
        actions: [
          {
            type: 'place-dir', val: 'academic-block', label: 'Get Directions to CSE Dept',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>'
          },
          {
            type: 'timetable', label: 'Open Live CSE Timetable',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
          },
          {
            type: 'place-map', val: 'academic-block', label: 'View on Campus Map',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/></svg>'
          }
        ]
      };
    }

    // 7. Student Cafeteria / Food Court / Canteen / Nescafe
    if (q.includes('food') || q.includes('canteen') || q.includes('cafeteria') || q.includes('lunch') || q.includes('breakfast') || q.includes('dinner') || q.includes('eat') || q.includes('snack') || q.includes('nescafe') || q.includes('juice') || q.includes('hungry') || q.includes('chai') || q.includes('coffee')) {
      return {
        text: `The <strong>Student Cafeteria & Food Court</strong> is located in the Central Campus Hub (near the Sports Arena):
• Multi-cuisine food court: North Indian thalis, South Indian, pasta, rolls & momos
• Nescafe coffee kiosk & fresh seasonal juice corner
• Spacious indoor dining and open-air lawn seating`,
        location: 'Central Campus Hub (Adjacent to Basketball & Badminton Courts)',
        timing: '8:30 AM – 7:30 PM (Daily)',
        actions: [
          {
            type: 'place-dir', val: 'cafeteria', label: 'Get Walking Directions',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>'
          },
          {
            type: 'place-map', val: 'cafeteria', label: 'View Food Court on Map',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/></svg>'
          }
        ]
      };
    }

    // 8. Campus Medical Room / Health Center / Ambulance / Doctor
    if (q.includes('medical') || q.includes('doctor') || q.includes('health') || q.includes('sick') || q.includes('hospital') || q.includes('medicine') || q.includes('emergency') || q.includes('ambulance') || q.includes('first aid') || q.includes('injury') || q.includes('fever')) {
      return {
        text: `The <strong>Campus Health Center</strong> is equipped for student emergency medical needs:
• Full-time Resident Medical Officer on duty
• First-aid examination beds and essential emergency medicines
• Dedicated on-campus 24x7 emergency ambulance service
• Tie-up with major Dehradun super-specialty hospitals for tertiary care`,
        location: 'Health Center, Ground Floor wing near Girls Hostel (GH1)',
        timing: '24 Hours Open (Emergency: +91-9105057111 / 108)',
        actions: [
          {
            type: 'contact', val: 'medical', label: 'Call Medical Desk: +91-9105057111',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
          },
          {
            type: 'place-dir', val: 'medical', label: 'Directions to Medical Room',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>'
          },
          {
            type: 'place-map', val: 'medical', label: 'View on Map',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/></svg>'
          }
        ]
      };
    }

    // 9. Hostels & Wardens (General Query)
    if (q.includes('hostel') || q.includes('warden') || q.includes('room') || q.includes('mess') || q.includes('hostel allotment') || q.includes('curfew') || q.includes('gate pass')) {
      return {
        text: `DBUU provides safe and comfortable on-campus living:
• <strong>Boys Hostels:</strong> BH1, BH2, BH3, BH4
• <strong>Girls Hostels:</strong> GH1, GH2
• <strong>Chief Warden:</strong> Mr Sundar Lal Saini (+91-9105057487)
• <strong>Office Location:</strong> BH3, Room No. 001, Ground Floor
• <strong>Hostel Gate Curfew:</strong> Strictly 9:30 PM`,
        location: 'Chief Warden Office: BH3, Room No. 001, Ground Floor',
        timing: 'Hostel gate closes at 9:30 PM',
        actions: [
          {
            type: 'procedure', val: 'hostel', label: 'Hostel Allotment & Rules',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>'
          },
          {
            type: 'contact', val: 'hostel', label: 'Call Chief Warden',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
          },
          {
            type: 'place-dir', val: 'hostel', label: 'Directions to Hostels',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>'
          }
        ]
      };
    }

    // 10. Bonafide Certificate (Prompt from Mockup)
    if (q.includes('bonafide') || q.includes('certificate') || q.includes('character certificate') || q.includes('migration')) {
      return {
        text: 'You can apply for Bonafide Certificate through the Student Administration Office. It is issued for education loans, passport/visa, and bus concession verification.',
        location: 'Administration Block, Ground Floor (Counter 2)',
        timing: '10:00 AM – 4:00 PM (Mon to Fri)',
        actions: [
          {
            type: 'procedure', val: 'bonafide', label: 'View Procedure',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>'
          },
          {
            type: 'place-dir', val: 'admin-block', label: 'Get Directions',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>'
          },
          {
            type: 'contact', val: 'admin', label: 'Contact Office',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
          }
        ]
      };
    }

    // 11. Exam Cell / COE / Datesheet / Results / Revaluation
    if (q.includes('exam') || q.includes('coe') || q.includes('result') || q.includes('datesheet') || q.includes('date sheet') || q.includes('marksheet') || q.includes('admit card') || q.includes('hall ticket') || q.includes('revaluation')) {
      return {
        text: 'The <strong>Controller of Examinations (COE)</strong> oversees examination schedules, university date-sheets, admit cards, and marks verification.',
        location: 'Examination Cell, Block B Ground Floor (Room 104)',
        timing: '10:00 AM – 5:00 PM (Mon to Sat)',
        actions: [
          {
            type: 'contact', val: 'exam', label: 'Contact Exam Cell',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
          },
          {
            type: 'place-dir', val: 'exam-cell', label: 'Directions to Exam Cell',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>'
          },
          {
            type: 'place-map', val: 'exam-cell', label: 'View Exam Cell on Map',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/></svg>'
          }
        ]
      };
    }

    // 12. Fees & Payment / Accounts
    if (q.includes('fee') || q.includes('payment') || q.includes('account') || q.includes('challan') || q.includes('due') || q.includes('tuition')) {
      return {
        text: 'Semester tuition and hostel fees can be cleared online through the ERP student portal or at the Accounts Section counter in Admin Block.',
        location: 'Accounts Department, Admin Block Ground Floor (Counters 4 & 5)',
        timing: '10:00 AM – 03:30 PM (Mon to Fri)',
        actions: [
          {
            type: 'place-dir', val: 'accounts', label: 'Directions to Fee Counter',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>'
          },
          {
            type: 'contact', val: 'fees', label: 'Contact Accounts Section',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
          }
        ]
      };
    }

    // 13. Bus & Transport Routes
    if (q.includes('bus') || q.includes('transport') || q.includes('route') || q.includes('cab') || q.includes('commute') || q.includes('van')) {
      return {
        text: 'University bus routes cover all major localities across Dehradun, Rishikesh, Haridwar, Premnagar, Ballupur, and Vikasnagar. Buses depart campus daily at 4:45 PM.',
        location: 'Transport Helpdesk, Near Campus Gate 2',
        timing: '07:30 AM – 06:00 PM (Mon to Sat)',
        actions: [
          {
            type: 'contact', val: 'transport', label: 'Call Transport: +91-9045599805',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
          }
        ]
      };
    }

    // 14. Timetable / Schedule / Classes
    if (q.includes('timetable') || q.includes('schedule') || q.includes('class') || q.includes('lecture') || q.includes('today') || q.includes('subject')) {
      return {
        text: 'Your daily schedule is live on your Timetable tab! Today’s schedule includes Design & Analysis of Algorithms, Database Management Systems, and OS Lab.',
        location: 'Block B, School of Computing',
        timing: 'Current Active Slot: 10:00 AM – 11:00 AM',
        actions: [
          {
            type: 'timetable', label: 'Open Live Timetable',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
          }
        ]
      };
    }

    // 15. Uniform & Dress Code
    if (q.includes('uniform') || q.includes('dress') || q.includes('dress code') || q.includes('wear') || q.includes('clothes') || q.includes('attire')) {
      return {
        text: `<strong>DBUU Dress Code Regulations:</strong>
• <strong>Monday to Thursday:</strong> Formal University Uniform (Navy blue blazer, crisp white formal shirt, steel grey trousers, university tie, and compulsory ID card) is mandatory.
• <strong>Friday & Saturday:</strong> Smart business formals allowed.
• Slippers, ripped jeans, and informal graphic tees are strictly prohibited in academic blocks.`,
        location: 'All Academic & Administrative Blocks',
        timing: 'Enforced 8:45 AM – 4:30 PM',
        actions: [
          {
            type: 'procedure', val: 'id-card', label: 'ID Card Guidelines',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/></svg>'
          }
        ]
      };
    }

    // 16. Attendance Rules & Criteria
    if (q.includes('attendance') || q.includes('shortage') || q.includes('criteria') || q.includes('percentage') || q.includes('75') || q.includes('detain') || q.includes('eligible')) {
      return {
        text: `<strong>DBUU Attendance Criteria:</strong>
• A minimum of <strong>75% aggregate attendance</strong> across all subjects is mandatory to appear in semester final examinations.
• Sahil, your current verified attendance is <strong>82.14%</strong> — you are fully in the safe zone!`,
        location: 'ERP Student Portal Attendance Record',
        timing: 'Updated Real-time After Every Lecture',
        actions: [
          {
            type: 'timetable', label: 'Check Today Class Schedule',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
          }
        ]
      };
    }

    // 17. Anti-Ragging Helpline & Proctor
    if (q.includes('ragging') || q.includes('harass') || q.includes('bully') || q.includes('proctor') || q.includes('anti ragging') || q.includes('safety') || q.includes('discipline')) {
      return {
        text: `DBUU maintains a <strong>strict Zero-Tolerance Policy</strong> against ragging or bullying. The Proctorial Board and Anti-Ragging Flying Squad patrol all hostels and academic areas 24x7.
• National Anti-Ragging Toll-Free: <strong>1800 180 5522</strong>
• University Chief Proctor: <strong>+91-9105057123</strong>`,
        location: 'Chief Proctor Office, Admin Block 1st Floor',
        timing: '24x7 Emergency Help Active',
        actions: [
          {
            type: 'contact', val: 'ragging', label: 'Call Proctor: +91-9105057123',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
          }
        ]
      };
    }

    // 18. Wi-Fi / Internet / ERP Login
    if (q.includes('wifi') || q.includes('wi-fi') || q.includes('internet') || q.includes('network') || q.includes('password') || q.includes('erp') || q.includes('portal') || q.includes('login')) {
      return {
        text: `To connect to Campus Wi-Fi:
1. Select SSID: <strong>DBUU-Student-WiFi</strong>
2. In the browser login window, enter your Enrolment Number: <strong>2301040889</strong>
3. Enter your default ERP portal password.
For password resets, contact the ERP helpdesk in Block B.`,
        location: 'Computer Center, Academic Block B',
        timing: '09:30 AM – 05:00 PM',
        actions: [
          {
            type: 'contact', val: 'erp', label: 'Call ERP Desk: +91-9105057138',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
          }
        ]
      };
    }

    // 19. ID Card Re-issue
    if (q.includes('id card') || q.includes('lost id') || q.includes('smart card') || q.includes('duplicate card')) {
      return {
        text: 'Lost or damaged student ID cards can be re-issued through the Security & ERP desk after paying the ₹200 fee at Accounts counter.',
        location: 'Admin Block Ground Floor & ERP Desk Block B',
        timing: '10:00 AM – 04:00 PM',
        actions: [
          {
            type: 'procedure', val: 'id-card', label: 'ID Card Re-issue Steps',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/></svg>'
          },
          {
            type: 'place-dir', val: 'admin-block', label: 'Directions to Admin Block',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>'
          }
        ]
      };
    }

    // 20. Student Leave Application
    if (q.includes('leave') || q.includes('holiday') || q.includes('absent') || q.includes('permission') || q.includes('sick')) {
      return {
        text: 'To apply for official student leave, write an application endorsed by your Class Counselor and get it approved by your Department HOD. Hostellers must show the approved stamped copy to their warden.',
        location: 'HOD CSE Office, Room 210, Block B',
        timing: 'Submit before 11:00 AM on leave date',
        actions: [
          {
            type: 'procedure', val: 'leave', label: 'Leave Application Steps',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>'
          }
        ]
      };
    }

    // 21. Scholarship
    if (q.includes('scholarship') || q.includes('nsp') || q.includes('domicile') || q.includes('financial aid')) {
      return {
        text: 'National, state, and merit scholarships are administered through the Scholarship Desk in Admin Block 1st Floor.',
        location: 'Admin Block, 1st Floor Room 204',
        timing: '10:00 AM – 3:30 PM (Mon to Fri)',
        actions: [
          {
            type: 'procedure', val: 'scholarship', label: 'Scholarship Guidelines',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>'
          }
        ]
      };
    }

    // 22. Sports & Gym
    if (q.includes('sport') || q.includes('gym') || q.includes('cricket') || q.includes('football') || q.includes('badminton') || q.includes('fitness')) {
      return {
        text: 'DBUU sports facilities include an international-sized football and cricket ground, outdoor basketball courts, indoor badminton courts, and a student gymnasium near the Cafeteria Hub.',
        location: 'DBUU Sports Complex (Near Cafeteria)',
        timing: '6:00 AM – 8:30 AM & 4:30 PM – 7:30 PM',
        actions: [
          {
            type: 'place-dir', val: 'cafeteria', label: 'Directions to Sports Hub',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>'
          },
          {
            type: 'place-map', val: 'cafeteria', label: 'View on Campus Map',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/></svg>'
          }
        ]
      };
    }

    // 23. Default Fallback
    return {
      text: `I'm here to help you navigate DBUU with ease! You can ask me:
• <strong>"Where to go?"</strong> — explore departments, labs, food & hostels
• <strong>"Who to contact?"</strong> — official phone numbers & warden contacts
• <strong>"Where is library?"</strong> or <strong>"Where is CSE department?"</strong>
• <strong>"Bonafide certificate"</strong>, <strong>"Hostel rules"</strong>, or <strong>"Bus routes"</strong>`,
      location: 'Dev Bhoomi Uttarakhand University, Manduwala, Dehradun',
      timing: 'Campus Operating Hours: 8:45 AM – 4:30 PM',
      actions: [
        {
          type: 'places-dir', label: '🗺️ Where to Go? (Directory)',
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>'
        },
        {
          type: 'contacts', label: '☎️ Who to Contact?',
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
        },
        {
          type: 'procedure', val: 'bonafide', label: '📋 View Procedures',
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>'
        }
      ]
    };
  }

  function handleSendChat(text) {
    if (!text || !text.trim()) return;
    addUserMessage(text.trim());

    // Show realistic typing indicator
    if (chatTypingRow) {
      chatTypingRow.style.display = 'flex';
      if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Realistic AI latency
    setTimeout(() => {
      if (chatTypingRow) {
        chatTypingRow.style.display = 'none';
      }
      const response = generateBotResponse(text);
      addBotMessage(response);
    }, 450);
  }

  // ==========================================================================
  // CAMPUS PLACES & MAP CONTROLLER
  // ==========================================================================

  let currentPlacesMode = 'directory'; // 'directory' or 'map'
  let currentPlaceCategory = 'all';

  const placesDirectoryView = document.getElementById('placesDirectoryView');
  const placesMapView = document.getElementById('placesMapView');
  const btnPlacesDirectory = document.getElementById('btnPlacesDirectory');
  const btnPlacesMap = document.getElementById('btnPlacesMap');
  const placesViewToggleBtn = document.getElementById('placesViewToggleBtn');
  const placesToggleIcon = document.getElementById('placesToggleIcon');
  const placesHeaderTitle = document.getElementById('placesHeaderTitle');
  const whereSearchInput = document.getElementById('whereSearchInput');
  const sheetTitle = document.getElementById('sheetTitle');
  const sheetSubtitle = document.getElementById('sheetSubtitle');
  const getDirectionsBtn = document.getElementById('getDirectionsBtn');
  let currentSelectedPlace = 'exam-cell';

  function setPlacesMode(mode) {
    currentPlacesMode = mode;
    if (mode === 'map') {
      if (placesDirectoryView) placesDirectoryView.style.display = 'none';
      if (placesMapView) placesMapView.style.display = 'flex';
      if (btnPlacesDirectory) btnPlacesDirectory.classList.remove('active');
      if (btnPlacesMap) btnPlacesMap.classList.add('active');
      if (placesHeaderTitle) placesHeaderTitle.textContent = 'Campus Map';
      if (placesToggleIcon) placesToggleIcon.textContent = '📋 List';
    } else {
      if (placesDirectoryView) placesDirectoryView.style.display = 'block';
      if (placesMapView) placesMapView.style.display = 'none';
      if (btnPlacesDirectory) btnPlacesDirectory.classList.add('active');
      if (btnPlacesMap) btnPlacesMap.classList.remove('active');
      if (placesHeaderTitle) placesHeaderTitle.textContent = 'Find a Place';
      if (placesToggleIcon) placesToggleIcon.textContent = '🗺️ Map';
    }
  }

  function filterPlacesDirectory() {
    const query = (whereSearchInput ? whereSearchInput.value : '').toLowerCase().trim();
    const cards = document.querySelectorAll('.important-places-list .place-card');

    cards.forEach(card => {
      const cat = card.dataset.cat;
      const text = card.textContent.toLowerCase();
      const matchesCat = (currentPlaceCategory === 'all' || cat === currentPlaceCategory);
      const matchesSearch = !query || text.includes(query);

      if (matchesCat && matchesSearch) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }

  function focusPlaceOnMap(placeId) {
    const place = DBUU_DATA.places[placeId];
    if (!place) return;
    currentSelectedPlace = placeId;

    // Update Bottom Sheet
    if (sheetTitle) sheetTitle.textContent = place.name;
    if (sheetSubtitle) sheetSubtitle.textContent = place.sub;

    // Update Pins
    document.querySelectorAll('.map-pin-pill').forEach(pin => {
      if (pin.dataset.place === placeId) {
        pin.classList.add('active-pulse');
        pin.classList.add('selected');
      } else {
        pin.classList.remove('active-pulse');
        pin.classList.remove('selected');
      }
    });
  }

  // ==========================================================================
  // WHO TO CONTACT
  // ==========================================================================

  const contactIssueSelect = document.getElementById('contactIssueSelect');
  const contactTitle = document.getElementById('contactTitle');
  const contactOffice = document.getElementById('contactOffice');
  const contactPhoneRow = document.getElementById('contactPhoneRow');
  const contactPhoneText = document.getElementById('contactPhoneText');
  const contactEmailRow = document.getElementById('contactEmailRow');
  const contactEmailText = document.getElementById('contactEmailText');
  const contactTimingText = document.getElementById('contactTimingText');
  const contactGetDirectionsBtn = document.getElementById('contactGetDirectionsBtn');

  function selectContactCategory(deptKey) {
    if (contactIssueSelect) {
      contactIssueSelect.value = deptKey;
    }
    updateContactCard(deptKey);
  }

  function updateContactCard(deptKey) {
    const data = DBUU_DATA.contacts[deptKey] || DBUU_DATA.contacts.exam;
    if (contactTitle) contactTitle.textContent = data.title;
    if (contactOffice) contactOffice.textContent = data.office;
    if (contactPhoneText) contactPhoneText.textContent = data.phone;
    if (contactPhoneRow) contactPhoneRow.href = data.tel;
    if (contactEmailText) contactEmailText.textContent = data.email;
    if (contactEmailRow) contactEmailRow.href = `mailto:${data.email}`;
    if (contactTimingText) contactTimingText.textContent = data.timing;
    const hostelDirectory = document.getElementById('hostelDirectory');
    if (hostelDirectory) hostelDirectory.hidden = deptKey !== 'hostel';

    if (contactGetDirectionsBtn) {
      contactGetDirectionsBtn.onclick = () => {
        focusPlaceOnMap(data.placeId);
        navigateTo('places');
      };
    }
  }

  // ==========================================================================
  // TIMETABLE
  // ==========================================================================

  const timetableSchedule = document.getElementById('timetableSchedule');

  function renderTimetableForDay(dayKey) {
    if (!timetableSchedule) return;
    const slots = DBUU_DATA.timetables[dayKey] || DBUU_DATA.timetables.Mon;

    timetableSchedule.innerHTML = slots.map(slot => {
      if (slot.isLunch) {
        return `
          <div class="tt-slot break">
            <div class="slot-time">${slot.time.split('–')[0]}<small>${slot.time.split('–')[1] || ''}</small></div>
            <div class="slot-card lunch"><span>${slot.title}</span></div>
          </div>
        `;
      }

      const isLive = slot.isLive ? '<div class="live-tag">ONGOING CLASS</div>' : '';
      const tagClass = slot.isLab ? 'lab' : '';
      const activeClass = slot.status === 'active' ? 'active' : (slot.status === 'done' ? 'done' : '');

      return `
        <div class="tt-slot ${activeClass}">
          <div class="slot-time">${slot.time.split('–')[0]}<small>${slot.time.split('–')[1] || ''}</small></div>
          <div class="slot-card ${activeClass}">
            ${isLive}
            <span class="slot-type ${tagClass}">${slot.type}</span>
            <h4>${slot.title}</h4>
            <p>${slot.prof ? slot.prof + ' · ' : ''}${slot.room}</p>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==========================================================================
  // BIND ALL INTERACTIONS & EVENT LISTENERS
  // ==========================================================================

  function bindApp() {
    // 1. Navigation Clicks via data-go
    document.addEventListener('click', (e) => {
      const goTarget = e.target.closest('[data-go]');
      if (goTarget && !goTarget.classList.contains('back-arrow-btn')) {
        e.preventDefault();
        const dest = goTarget.dataset.go;

        // Specific sub-actions
        if (goTarget.dataset.procId) {
          showProcedureDetail(goTarget.dataset.procId);
        } else if (goTarget.dataset.placeId) {
          focusPlaceOnMap(goTarget.dataset.placeId);
          navigateTo('places');
        } else if (goTarget.dataset.contactDept) {
          selectContactCategory(goTarget.dataset.contactDept);
          navigateTo('contacts');
        } else if (dest === 'attendance-detail') {
          showToast('Attendance: 82.14% · Eligible for Semester Examinations');
        } else {
          navigateTo(dest);
        }
      }
    });

    // 2. Back buttons
    document.querySelectorAll('.back-arrow-btn').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        goBack();
      };
    });

    // 3. Buddy Home Fast Search Bar
    const buddyHomeInput = document.getElementById('buddyHomeInput');
    const buddyHomeSendBtn = document.getElementById('buddyHomeSendBtn');

    if (buddyHomeSendBtn && buddyHomeInput) {
      const triggerBuddySearch = () => {
        const query = buddyHomeInput.value.trim();
        if (!query) return;
        buddyHomeInput.value = '';
        navigateTo('chat');
        setTimeout(() => handleSendChat(query), 120);
      };

      buddyHomeSendBtn.onclick = triggerBuddySearch;
      buddyHomeInput.onkeydown = (e) => {
        if (e.key === 'Enter') triggerBuddySearch();
      };
    }

    // 4. Chat Inputs
    if (chatSendBtn && chatTextInput) {
      const triggerChat = () => {
        const text = chatTextInput.value;
        if (!text.trim()) return;
        chatTextInput.value = '';
        handleSendChat(text);
      };

      chatSendBtn.onclick = triggerChat;
      chatTextInput.onkeydown = (e) => {
        if (e.key === 'Enter') triggerChat();
      };
    }

    // 5. Chat Preset Chips
    document.querySelectorAll('.chat-chip').forEach(chip => {
      chip.onclick = () => {
        const query = chip.dataset.quick;
        handleSendChat(query);
      };
    });

    // 6. Reset / Clear Chat
    if (clearChatBtn) {
      clearChatBtn.onclick = () => {
        if (!chatMessages) return;
        chatMessages.innerHTML = `
          <div class="chat-welcome-box">
            <div class="big-robot-avatar">
              <div class="robot-face mini">
                <div class="robot-ear left"></div>
                <div class="robot-head">
                  <div class="robot-eyes"><span class="eye"></span><span class="eye"></span></div>
                  <div class="robot-smile"></div>
                </div>
                <div class="robot-ear right"></div>
              </div>
            </div>
            <h3>Hi Sahil! 👋</h3>
            <p>I'm DBUU Buddy, your AI assistant.<br>How can I help you today?</p>
          </div>
        `;
        showToast('Chat history reset');
      };
    }

    // 7. Places Directory & Mode Controls
    if (btnPlacesDirectory) {
      btnPlacesDirectory.onclick = () => setPlacesMode('directory');
    }
    if (btnPlacesMap) {
      btnPlacesMap.onclick = () => setPlacesMode('map');
    }
    if (placesViewToggleBtn) {
      placesViewToggleBtn.onclick = () => {
        setPlacesMode(currentPlacesMode === 'directory' ? 'map' : 'directory');
      };
    }

    // 8. Places Search in "Where to Go" Directory
    if (whereSearchInput) {
      whereSearchInput.oninput = filterPlacesDirectory;
    }

    // 9. Places Category Filter Pills
    document.querySelectorAll('.place-filter-pill').forEach(pill => {
      pill.onclick = () => {
        document.querySelectorAll('.place-filter-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        currentPlaceCategory = pill.dataset.cat || 'all';
        filterPlacesDirectory();
      };
    });

    // 10. Place Cards Action Buttons (Directions & View on Map)
    document.querySelectorAll('.place-btn-dir').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const placeId = btn.dataset.place;
        showDirectionsModal(placeId);
      };
    });

    document.querySelectorAll('.place-btn-map').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const placeId = btn.dataset.place;
        setPlacesMode('map');
        focusPlaceOnMap(placeId);
      };
    });

    // 11. Map Pins Click
    document.querySelectorAll('.map-pin-pill').forEach(pin => {
      pin.onclick = () => {
        const placeId = pin.dataset.place;
        focusPlaceOnMap(placeId);
      };
    });

    // 12. Map Search
    const mapSearchInput = document.getElementById('mapSearchInput');
    if (mapSearchInput) {
      mapSearchInput.oninput = (e) => {
        const val = e.target.value.toLowerCase();
        for (const [key, place] of Object.entries(DBUU_DATA.places)) {
          if (place.name.toLowerCase().includes(val) || place.sub.toLowerCase().includes(val)) {
            focusPlaceOnMap(key);
            break;
          }
        }
      };
    }

    // 13. Map Get Directions Button
    if (getDirectionsBtn) {
      getDirectionsBtn.onclick = () => {
        showDirectionsModal(currentSelectedPlace);
      };
    }

    // 14. Procedures List Cards Click
    document.querySelectorAll('.procedure-item-card').forEach(card => {
      card.onclick = () => {
        const procId = card.dataset.proc;
        showProcedureDetail(procId);
      };
    });

    // 15. Contact Issue Dropdown Change
    if (contactIssueSelect) {
      contactIssueSelect.onchange = (e) => {
        updateContactCard(e.target.value);
      };
    }

    // 16. Other Helpful Contacts in Contacts Tab
    document.querySelectorAll('.other-contact-item').forEach(item => {
      item.onclick = () => {
        const dept = item.dataset.dept;
        if (dept === 'welfare') selectContactCategory('admin');
        else if (dept === 'erp') selectContactCategory('erp');
        else if (dept === 'warden') selectContactCategory('hostel');
      };
    });

    // 17. Updates Filter Tabs
    document.querySelectorAll('.filter-pill').forEach(pill => {
      pill.onclick = () => {
        document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const filter = pill.dataset.filter;
        document.querySelectorAll('.update-card-item').forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      };
    });

    // 18. Day Tabs for Timetable
    document.querySelectorAll('.day-tab').forEach(tab => {
      tab.onclick = () => {
        document.querySelectorAll('.day-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderTimetableForDay(tab.dataset.day);
      };
    });

    // 19. Query Ticket Form Submit
    const querySubmitForm = document.getElementById('querySubmitForm');
    if (querySubmitForm) {
      querySubmitForm.onsubmit = (e) => {
        e.preventDefault();
        showToast('✓ Ticket submitted! Ticket ID: #DBUU-74892');
        querySubmitForm.reset();
        setTimeout(() => goBack(), 1200);
      };
    }
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    bindApp();
    renderTimetableForDay('Mon');
    updateContactCard('exam');
  });

})();
