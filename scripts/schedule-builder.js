// Schedule Builder with Smart Validation
document.addEventListener('DOMContentLoaded', function() {
    // Program data with audience compatibility (enhanced with detailed information)
    const programsData = {
        'hello-hope': {
            id: 'hello-hope',
            name: 'HELLO HOPE',
            tagline: 'Staying Human: Mental Health and Connection in an A.I. / Social Media World',
            description: 'PARENT/GUARDIAN VERSION - Practical tools for fostering mental health and building lasting connection with your kids! \n STUDENT VERSION - Practical tools for fostering mental health and building real human bonds that actually stick',
            focus: 'This student session focuses on bringing encouragement and relief to participants to tackle stress and anxiety during and after a pandemic. Learning components include the connection between social media, empathy and the health benefits of face to face interaction, and practical take-aways on how to create stronger bonds with others.',
            materials: 'Students will receive practical handouts with strategies for managing stress, building authentic connections, and creating healthier relationships with technology and peers.',
            versions: ['Gr. 4-6', 'Gr. 7-8', 'Gr. 9-10', 'Gr. 11-12', 'Elementary Faculty', 'Secondary Faculty', 'Sr. Admin.', 'Elementary Parents/Guardians', 'Secondary Parents/Guardians', 'Corporate', 'Teams'],
            duration: '60 min',
            curriculum: 'Global/responsible citizenship, interrelationships, perspective, the local community, Social-Emotional Learning, Healthy relationships, self-awareness and sense of identity.',
            hasParts: false
        },
        'colour-blind': {
            id: 'colour-blind',
            name: 'COLOUR BLIND?',
            tagline: 'Why Being "Not Racist" Is Not Enough Anymore',
            description: 'Part 1 explores why this fight against racism is a matter of the heart. Part 2 delivers actionable steps.',
            focus: 'PART 1 for Students focuses on why this issue is even worth our time and why it needs to be a matter of the heart before change can occur. The three objectives are: (1) To explain what racism is and isn\'t once and for all, (2) to help us see how it connects to us here and now, and (3) to inspire us to be the opposite of racist for the long haul. PART 2 focuses on practical ways we can interrupt racism and create a sweeter, safer, stronger school community.',
            focusAdult: 'The adult versions have three objectives: (1) to remind you that it is not just "ok" but it is crucial that we come together and have a million of these conversations, (2) to help you identify where you are at on this journey of awareness and combating racism, and (3) to inspire you to be the opposite for the long haul (regardless of how old you are). Part 2 for adults helps us identify where we go from here with actionable steps and guiding principles for your anti-racism practice.',
            materials: 'Grade 7-12 students receive a handout entitled "Stuff to Pack and Steps to Take for Your Anti-Racism Journey" with age-appropriate book titles, articles, and videos. Primary students receive a printable colour poster with the "Three Truths" about skin colour and a working definition of racism in kid-friendly language.',
            versions: ['Gr. 7-8 (Part 1)', 'Gr. 7-8 (Part 2)', 'Gr. 9-10 (Part 1)', 'Gr. 9-10 (Part 2)', 'Gr. 11-12 (Part 1)', 'Gr. 11-12 (Part 2)', 'Elementary Faculty', 'Secondary Faculty', 'Sr. Admin.', 'Elementary Parents/Guardians', 'Secondary Parents/Guardians', 'Corporate', 'Teams'],
            duration: '60 min each',
            curriculum: 'Global/responsible citizenship, interrelationships, perspective, the local community, Social-Emotional Learning, Healthy relationships, self-awareness and sense of identity. Global citizenship and communities, local communities (social studies), Canada a changing society.',
            hasParts: true
        },
        'stick-truth': {
            id: 'stick-truth',
            name: 'STICK WITH THE TRUTH',
            tagline: 'Three Truths About Skin Colour',
            description: 'Age-appropriate way to stick with truths about skin colour.',
            focus: 'The Primary Presentation focuses on the three truths about skin colour and on equipping students in an age-appropriate way to stick with those truths so as not to believe any lies about skin colour which cause harm. PART 2 (for Gr. 4-6) focuses on practical ways we can interrupt racism and create a sweeter, safer, stronger school community in an age appropriate way.',
            materials: 'Primary and junior students will receive a printable colour poster with the "Three Truths" about skin colour, and a working definition of racism in kid-friendly language.',
            versions: ['K-3', 'Gr. 4-6 (Part 1)', 'Gr. 4-6 (Part 2)'],
            duration: '60 min each',
            curriculum: 'Global citizenship and communities, local communities (social studies), Canada a changing society.',
            hasParts: true
        },
        'just-here': {
            id: 'just-here',
            name: 'I\'M JUST HERE',
            tagline: 'What Am I Doing? What\'s The Point?',
            description: 'Raw talk on self-identity, peer conflicts, and the secret to supreme satisfaction.',
            focus: '"I\'m just here." Some of us don\'t have a clue what we are doing, what the point is, or where we can go from here. Many of us are existing but not really living as we feel a sense of purposelessness. This raw, sincere, and encouraging talk tackles peer-conflicts and motivation for the future by going upstream to look at self-identity, purpose, and the "secret to supreme satisfaction".',
            materials: 'Students receive guidance materials focused on self-discovery, purpose-finding exercises, and practical strategies for navigating peer relationships and future planning.',
            versions: ['Gr. 7-8', 'Gr. 9-10', 'Gr. 11-12', 'Camps', 'Teams'],
            duration: '60 min',
            curriculum: 'Global/responsible citizenship, interrelationships, perspective, the local community, Social-Emotional Learning, Healthy relationships, self-awareness and sense of identity.',
            hasParts: false
        },
        'man-up': {
            id: 'man-up',
            name: 'MASKulinity',
            tagline: 'Being A "Real Man" In Unreal Times',
            description: 'Straight conversation about male influence on culture and practical tools for using it for good.',
            focus: 'A no-joke conversation about the reality of the male influence on culture, the opportunity to use that influence for good, and practical tools to do it solo or with a squad.',
            materials: 'Grade 7-12 students will receive a handout entitled "MASKulinity - Cheat Sheet" which has age-appropriate words of affirmations for young boys to encourage themselves with as well as a couple of tips from the presentation to implement in their own interpersonal relationships.',
            versions: ['Gr. 6-8', 'Gr. 9-10', 'Gr. 11-12'],
            duration: '60 min',
            curriculum: 'Global/responsible citizenship, interrelationships, perspective, the local community, Social-Emotional Learning, Healthy relationships, self-awareness and sense of identity.',
            hasParts: false
        },
        'reconnect': {
            id: 'reconnect',
            name: 'RECONNECT',
            tagline: 'Finding Purpose In The Exhaustion',
            description: 'Help your team reconnect to what matters and reach the finish line.',
            focus: 'A focused session designed specifically for educators and administrators who are experiencing burnout and compassion fatigue. This presentation provides practical strategies for managing stress, reconnecting with purpose, and building resilience within educational teams.',
            materials: 'Educators receive self-care resources, burnout prevention strategies, and team-building exercises to implement in their schools.',
            versions: ['Elementary Faculty', 'Secondary Faculty', 'Administration', 'Special Teams'],
            duration: '60 min',
            curriculum: 'Professional development, wellness, team building, leadership development.',
            hasParts: false
        }
    };

    // Active schedule state
    let activeSchedule = [];

    // Version selection modal state
    let versionSelectionModal = null;
    let currentProgramForSelection = null;

    // Initialize
    init();

    function init() {
        renderPrograms();
        setupEventListeners();
        checkForPreselectedProgram();
    }

    // Check URL for preselected program
    function checkForPreselectedProgram() {
        const urlParams = new URLSearchParams(window.location.search);
        const programId = urlParams.get('program');
        
        if (programId && programsData[programId]) {
            // Scroll to programs section
            setTimeout(() => {
                const programCard = document.querySelector(`[data-program-id="${programId}"]`);
                if (programCard) {
                    programCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    // Highlight briefly
                    programCard.style.boxShadow = '0 0 20px rgba(190, 30, 45, 0.4)';
                    setTimeout(() => {
                        programCard.style.boxShadow = '';
                    }, 2000);
                }
            }, 500);
        }
    }

    // Render all programs
    function renderPrograms() {
        const grid = document.getElementById('programsGrid');
        grid.innerHTML = '';

        Object.values(programsData).forEach(program => {
            const card = createProgramCard(program);
            grid.appendChild(card);
        });
    }

    // Create program card
    function createProgramCard(program) {
        const card = document.createElement('div');
        card.className = 'program-card-builder';
        card.setAttribute('data-program-id', program.id);

        const isInSchedule = activeSchedule.some(item => item.id === program.id);
        const versionsText = program.versions.length > 3 
            ? `${program.versions.slice(0, 3).join(', ')} +${program.versions.length - 3} more`
            : program.versions.join(', ');

        card.innerHTML = `
            <div class="program-card-header">
                <h3>${program.name}</h3>
                <p class="program-versions-brief">${versionsText}</p>
            </div>
            <div class="program-card-body">
                <p>${program.description}</p>
            </div>
            <div class="program-card-footer">
                <button class="btn-add-program" data-program-id="${program.id}" ${isInSchedule ? 'disabled' : ''}>
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
                    </svg>
                    ${isInSchedule ? 'Added' : 'Add to Schedule'}
                </button>
            </div>
        `;

        return card;
    }

    // Setup event listeners
    function setupEventListeners() {
        // Add to schedule buttons
        document.getElementById('programsGrid').addEventListener('click', function(e) {
            const btn = e.target.closest('.btn-add-program');
            if (btn && !btn.disabled) {
                const programId = btn.getAttribute('data-program-id');
                addToSchedule(programId);
            }
        });

        // Clear schedule
        document.getElementById('clearSchedule').addEventListener('click', clearSchedule);

        // Proceed to contact
        document.getElementById('proceedToContact').addEventListener('click', showContactForm);

        // Back to schedule
        document.getElementById('backToSchedule').addEventListener('click', hideContactForm);

        // Form submission
        document.getElementById('scheduleContactForm').addEventListener('submit', handleFormSubmission);
    }

    // Show version selection modal
    function showVersionSelectionModal(programId, isEditing = false) {
        const program = programsData[programId];
        if (!program) return;

        currentProgramForSelection = program;

        // Create modal if it doesn't exist
        if (!versionSelectionModal) {
            versionSelectionModal = createVersionSelectionModal();
            document.body.appendChild(versionSelectionModal);
        }

        // Populate modal with detailed program information
        document.getElementById('scheduleModalProgramName').textContent = program.name;
        document.getElementById('scheduleModalProgramTagline').textContent = program.tagline;
        document.getElementById('scheduleModalDescription').textContent = program.description;
        document.getElementById('scheduleModalFocus').textContent = program.focus;

        // Handle adult focus if present
        const adultFocusEl = document.getElementById('scheduleModalFocusAdult');
        if (program.focusAdult) {
            adultFocusEl.textContent = program.focusAdult;
            adultFocusEl.style.display = 'block';
        } else {
            adultFocusEl.style.display = 'none';
        }

        document.getElementById('scheduleModalMaterials').textContent = program.materials;
        document.getElementById('scheduleModalDuration').textContent = program.duration;
        document.getElementById('scheduleModalCurriculum').textContent = program.curriculum;

        // Populate version checkboxes
        const checkboxesContainer = versionSelectionModal.querySelector('.version-checkboxes');
        checkboxesContainer.innerHTML = '';

        // Get current versions if editing
        const currentItem = isEditing ? activeSchedule.find(item => item.id === programId) : null;
        const currentVersions = currentItem ? currentItem.selectedVersions : [];

        // Filter out versions based on program
        let excludedVersions = ['Sr. Admin.', 'Corporate', 'Teams'];
        let specialNote = null;

        // Special handling for "I'm Just Here" program
        if (program.id === 'just-here') {
            excludedVersions = ['Camps', 'Teams'];
            specialNote = {
                text: 'For Non-Profit, Teams, Camps, and Special Groups, please contact us',
                buttonText: 'Contact Us',
                buttonLink: '/contact'
            };
        }

        // Special handling for "RECONNECT" program
        if (program.id === 'reconnect') {
            excludedVersions = ['Administration', 'Special Teams'];
            specialNote = {
                text: 'For Principal/Vice-Principal conferences, Senior Administrators, Management, Teams, etc. please contact us',
                buttonText: 'Contact Us',
                buttonLink: '/contact'
            };
        }

        const availableVersions = program.versions.filter(version => !excludedVersions.includes(version));

        availableVersions.forEach(version => {
            const isChecked = currentVersions.includes(version);
            const checkboxDiv = document.createElement('div');
            checkboxDiv.className = 'version-checkbox-item';
            checkboxDiv.innerHTML = `
                <label class="version-checkbox-label">
                    <input type="checkbox" value="${version}" class="version-checkbox" ${isChecked ? 'checked' : ''}>
                    <span class="checkmark"></span>
                    ${version}
                </label>
            `;
            checkboxesContainer.appendChild(checkboxDiv);
        });

        // Add contact note for excluded versions
        if (specialNote) {
            const contactNote = document.createElement('div');
            contactNote.className = 'contact-note';
            contactNote.innerHTML = `
                <p>${specialNote.text}</p>
                <a href="${specialNote.buttonLink}" class="btn-contact-pricing">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z"/>
                    </svg>
                    ${specialNote.buttonText}
                </a>
            `;
            checkboxesContainer.appendChild(contactNote);
        } else {
            const contactNote = document.createElement('div');
            contactNote.className = 'contact-note';
            contactNote.innerHTML = `
                <p>For Sr. Admin, Non-Profit, Corporate, and Teams, please contact us</p>
                <a href="/contact" class="btn-contact-pricing">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z"/>
                    </svg>
                    Contact Us
                </a>
            `;
            checkboxesContainer.appendChild(contactNote);
        }

        // Update button text
        const addBtn = versionSelectionModal.querySelector('.modal-add-selected');
        addBtn.textContent = isEditing ? 'Update Versions' : 'Add Selected Versions';

        // Show modal
        versionSelectionModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Focus on first checkbox
        setTimeout(() => {
            const firstCheckbox = versionSelectionModal.querySelector('.version-checkbox');
            if (firstCheckbox) firstCheckbox.focus();
        }, 100);
    }

    // Edit program versions
    function editProgramVersions(programId) {
        showVersionSelectionModal(programId, true);
    }

    // Create version selection modal
    function createVersionSelectionModal() {
        const modal = document.createElement('div');
        modal.className = 'version-selection-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close" aria-label="Close modal">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div class="modal-header">
                    <h2 id="scheduleModalProgramName"></h2>
                    <p class="program-tagline" id="scheduleModalProgramTagline"></p>
                </div>
                <div class="modal-body">
                    <div class="modal-section">
                        <h3>
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M11,16.5L6.5,12L7.91,10.59L11,13.67L16.59,8.09L18,9.5L11,16.5Z"/>
                            </svg>
                            Overview
                        </h3>
                        <p id="scheduleModalDescription"></p>
                    </div>
                    <div class="modal-section">
                        <h3>
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,3L1,9L12,15L21,10.09V17H23V9L12,3M18.82,9L12,12.72L5.18,9L12,5.28L18.82,9M17,16L12,18.72L7,16V12.27L12,15L17,12.27V16Z"/>
                            </svg>
                            Focus & Purpose
                        </h3>
                        <p id="scheduleModalFocus"></p>
                        <p id="scheduleModalFocusAdult" style="display: none;"></p>
                    </div>
                    <div class="modal-section">
                        <h3>
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19,2H14.82C14.4,0.84 13.3,0 12,0C10.7,0 9.6,0.84 9.18,2H5A2,2 0 0,0 3,4V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V4A2,2 0 0,0 19,2M12,2A1,1 0 0,1 13,3A1,1 0 0,1 12,4A1,1 0 0,1 11,3A1,1 0 0,1 12,2M7,6H17V8H7V6M7,10H17V12H7V10M7,14H17V16H7V14M7,18H14V20H7V18Z"/>
                            </svg>
                            Materials Provided
                        </h3>
                        <p id="scheduleModalMaterials"></p>
                    </div>
                    <div class="modal-section">
                        <h3>
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"/>
                            </svg>
                            Duration & Curriculum
                        </h3>
                        <p><strong>Duration:</strong> <span id="scheduleModalDuration"></span></p>
                        <p><strong>Curriculum Connections:</strong> <span id="scheduleModalCurriculum"></span></p>
                    </div>
                    <div class="modal-section">
                        <h3>
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,3L1,9L12,15L21,10.09V17H23V9L12,3M18.82,9L12,12.72L5.18,9L12,5.28L18.82,9M17,16L12,18.72L7,16V12.27L12,15L17,12.27V16Z"/>
                            </svg>
                            Select Versions
                        </h3>
                        <p class="modal-description">Choose one or more versions of this program to add to your schedule</p>
                        <div class="version-checkboxes"></div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary modal-cancel">Cancel</button>
                    <button class="btn-primary modal-add-selected" disabled>Add Selected Versions</button>
                </div>
            </div>
        `;

        // Event listeners
        const overlay = modal.querySelector('.modal-overlay');
        const closeBtn = modal.querySelector('.modal-close');
        const cancelBtn = modal.querySelector('.modal-cancel');
        const addBtn = modal.querySelector('.modal-add-selected');

        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            currentProgramForSelection = null;
        };

        overlay.addEventListener('click', closeModal);
        closeBtn.addEventListener('click', closeModal);
        cancelBtn.addEventListener('click', closeModal);

        // Handle checkbox changes
        modal.addEventListener('change', (e) => {
            if (e.target.classList.contains('version-checkbox')) {
                const checkedBoxes = modal.querySelectorAll('.version-checkbox:checked');
                addBtn.disabled = checkedBoxes.length === 0;
            }
        });

        // Handle add selected
        addBtn.addEventListener('click', () => {
            const selectedVersions = Array.from(modal.querySelectorAll('.version-checkbox:checked')).map(cb => cb.value);
            if (selectedVersions.length > 0) {
                // Check if program is already in schedule to determine if editing
                const isEditing = activeSchedule.some(item => item.id === currentProgramForSelection.id);
                addProgramWithVersions(currentProgramForSelection.id, selectedVersions, isEditing);
                closeModal();
            }
        });

        // Keyboard navigation
        modal.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeModal();
            }
        });

        return modal;
    }

    // Add program to schedule with selected versions
    function addProgramWithVersions(programId, selectedVersions, isEditing = false) {
        const program = programsData[programId];
        if (!program || selectedVersions.length === 0) return;

        if (isEditing) {
            // Update existing item
            const existingItem = activeSchedule.find(item => item.id === programId);
            if (existingItem) {
                existingItem.selectedVersions = selectedVersions;
            }
        } else {
            // Add new item
            const scheduleItem = {
                id: program.id,
                name: program.name,
                selectedVersions: selectedVersions,
                sessions: 1, // Each selected version counts as 1 presentation
                deliveryMethod: 'inPerson', // default to in-person
                notes: ''
            };

            activeSchedule.push(scheduleItem);
        }

        updateScheduleDisplay();
        updateProgramCards();
        updateScheduleNotes();

        // Track event
        if (typeof gtag !== 'undefined') {
            const eventName = isEditing ? 'program_updated_in_schedule' : 'program_added_to_schedule';
            gtag('event', eventName, {
                'event_category': 'schedule_builder',
                'event_label': `${program.name} (${selectedVersions.length} versions)`,
                'value': selectedVersions.length
            });
        }
    }

    // Update add to schedule button click handler
    // Add program to schedule
    function addToSchedule(programId) {
        showVersionSelectionModal(programId);
    }

    // Remove from schedule
    function removeFromSchedule(programId) {
        activeSchedule = activeSchedule.filter(item => item.id !== programId);
        updateScheduleDisplay();
        updateProgramCards();
        updateScheduleNotes();
    }

    // Update schedule display
    function updateScheduleDisplay() {
        const content = document.getElementById('scheduleContent');
        const count = document.getElementById('scheduleCount');
        const clearBtn = document.getElementById('clearSchedule');
        const proceedBtn = document.getElementById('proceedToContact');

        count.textContent = `(${activeSchedule.length} program${activeSchedule.length !== 1 ? 's' : ''})`;

        if (activeSchedule.length === 0) {
            content.innerHTML = `
                <div class="empty-schedule">
                    <svg viewBox="0 0 24 24" fill="currentColor" class="empty-icon">
                        <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
                    </svg>
                    <p>No programs added yet</p>
                    <p class="empty-hint">Click "Add to Schedule" on any program above to get started</p>
                </div>
            `;
            clearBtn.style.display = 'none';
            proceedBtn.style.display = 'none';
        } else {
            content.innerHTML = activeSchedule.map(item => createScheduleItem(item)).join('');
            clearBtn.style.display = 'flex';
            proceedBtn.style.display = 'flex';

            // Setup remove buttons
            content.querySelectorAll('.btn-remove').forEach(btn => {
                btn.addEventListener('click', function() {
                    const programId = this.getAttribute('data-program-id');
                    removeFromSchedule(programId);
                });
            });

            // Setup edit buttons
            content.querySelectorAll('.btn-edit').forEach(btn => {
                btn.addEventListener('click', function() {
                    const programId = this.getAttribute('data-program-id');
                    editProgramVersions(programId);
                });
            });

            // Setup change listeners for delivery method
            content.querySelectorAll('.delivery-select').forEach(select => {
                select.addEventListener('change', function() {
                    const programId = this.getAttribute('data-program-id');
                    const item = activeSchedule.find(i => i.id === programId);
                    if (item) {
                        item.deliveryMethod = this.value;
                    }
                });
            });

            // Setup notes textarea
            content.querySelectorAll('.notes-textarea').forEach(textarea => {
                textarea.addEventListener('input', function() {
                    const programId = this.getAttribute('data-program-id');
                    const item = activeSchedule.find(i => i.id === programId);
                    if (item) {
                        item.notes = this.value;
                    }
                });
            });
        }
    }

    // Create schedule item HTML
    function createScheduleItem(item) {
        const program = programsData[item.id];

        // Create version tags
        const versionTags = item.selectedVersions.map(version => `<span class="version-tag">${version}</span>`).join('');

        return `
            <div class="schedule-item">
                <div class="schedule-item-header">
                    <div>
                        <h4 class="schedule-item-title">${program.name}</h4>
                        <div class="selected-versions">${versionTags}</div>
                    </div>
                    <div class="schedule-item-actions">
                        <button class="btn-edit" data-program-id="${item.id}" aria-label="Edit ${program.name} versions">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z"/>
                            </svg>
                            Edit
                        </button>
                        <button class="btn-remove" data-program-id="${item.id}" aria-label="Remove ${program.name}">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="schedule-item-body">
                    <div class="form-group-inline">
                        <label for="delivery-${item.id}">Delivery Method *</label>
                        <select id="delivery-${item.id}" class="delivery-select" data-program-id="${item.id}" required>
                            <option value="inPerson" ${item.deliveryMethod === 'inPerson' ? 'selected' : ''}>In-Person</option>
                            <option value="virtual" ${item.deliveryMethod === 'virtual' ? 'selected' : ''}>Virtual</option>
                        </select>
                    </div>
                    <div class="form-group-inline">
                        <label for="notes-${item.id}">Notes (Optional)</label>
                        <textarea id="notes-${item.id}" class="notes-textarea" data-program-id="${item.id}"
                                  placeholder="Any specific requirements or preferences...">${item.notes}</textarea>
                    </div>
                </div>
            </div>
        `;
    }

    // Update program cards (disable if in schedule)
    function updateProgramCards() {
        document.querySelectorAll('.program-card-builder').forEach(card => {
            const programId = card.getAttribute('data-program-id');
            const btn = card.querySelector('.btn-add-program');
            const isInSchedule = activeSchedule.some(item => item.id === programId);

            if (isInSchedule) {
                btn.disabled = true;
                btn.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
                    </svg>
                    Added
                `;
            } else {
                btn.disabled = false;
                btn.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
                    </svg>
                    Add to Schedule
                `;
            }
        });
    }



    // Update schedule notes display
    function updateScheduleNotes() {
        const parentGuardianNote = document.getElementById('parentGuardianNote');
        if (!parentGuardianNote) return;

        // Show the parent/guardian note only when one of those versions is selected
        const hasParentGuardianVersions = activeSchedule.some(item =>
            item.selectedVersions.some(version => version.includes('Parents/Guardians'))
        );

        parentGuardianNote.hidden = !hasParentGuardianVersions;
    }

    // Clear schedule
    function clearSchedule() {
        if (confirm('Are you sure you want to clear your entire schedule?')) {
            activeSchedule = [];
        updateScheduleDisplay();
        updateProgramCards();
        updateScheduleNotes();
        }
    }

    // Show contact form
    function showContactForm() {
        document.querySelector('.program-selection').style.display = 'none';
        document.querySelector('.active-schedule').style.display = 'none';
        document.getElementById('contactFormSection').style.display = 'block';

        // Populate summary
        populateScheduleSummary();

        // Scroll to form
        document.getElementById('contactFormSection').scrollIntoView({ behavior: 'smooth' });
    }

    // Hide contact form
    function hideContactForm() {
        document.querySelector('.program-selection').style.display = 'block';
        document.querySelector('.active-schedule').style.display = 'flex';
        document.getElementById('contactFormSection').style.display = 'none';

        // Scroll to schedule
        document.querySelector('.active-schedule').scrollIntoView({ behavior: 'smooth' });
    }

    // Populate schedule summary
    function populateScheduleSummary() {
        const summary = document.getElementById('scheduleSummary');

        const summaryHTML = `
            <h3>
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19,19H5V8H19M16,1V3H8V1H6V3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3H18V1M17,12H12V17H17V12Z"/>
                </svg>
                Your Program Schedule
            </h3>
            ${activeSchedule.map((item, index) => {
                const program = programsData[item.id];
                return `
                    <div class="summary-item">
                        <h4>${index + 1}. ${program.name}</h4>
                        <div class="summary-detail">
                            <span class="summary-label">Version/Audience:</span>
                            <span class="summary-value">${item.selectedVersions.join(', ')}</span>
                        </div>
                        <div class="summary-detail">
                            <span class="summary-label">Sessions:</span>
                            <span class="summary-value">${program.hasParts && item.sessions === 2 ? 'Part 1 & Part 2' : `${item.sessions} session${item.sessions > 1 ? 's' : ''}`}</span>
                        </div>
                        <div class="summary-detail">
                            <span class="summary-label">Duration:</span>
                            <span class="summary-value">${program.duration}</span>
                        </div>
                        ${item.notes ? `
                            <div class="summary-detail">
                                <span class="summary-label">Notes:</span>
                                <span class="summary-value">${item.notes}</span>
                            </div>
                        ` : ''}
                    </div>
                `;
            }).join('')}
        `;

        summary.innerHTML = summaryHTML;
    }

    // Handle form submission
    async function handleFormSubmission(e) {
        e.preventDefault();

        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="currentColor" style="animation: spin 1s linear infinite;">
                <path d="M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z"/>
            </svg>
            Sending...
        `;

        try {
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);

            // Load EmailJS config
            const configResponse = await fetch('/api/config');
            const config = await configResponse.json();

            // Prepare schedule details with better formatting including delivery method
            const scheduleDetails = activeSchedule.map((item, index) => {
                const program = programsData[item.id];
                const deliveryText = item.deliveryMethod === 'inPerson' ? 'In-Person' : 'Virtual';
                return `
${index + 1}. ${program.name}
   • Version/Audience: ${item.selectedVersions.join(', ')}
   • Delivery Method: ${deliveryText}
   • Sessions: ${program.hasParts && item.sessions === 2 ? 'Part 1 & Part 2' : `${item.sessions} session(s)`}
   • Duration: ${program.duration}${item.notes ? `\n   • Notes: ${item.notes}` : ''}
                `.trim();
            }).join('\n\n');

            // Use dedicated schedule template if available, fallback to regular template
            const scheduleTemplateId = config.emailjs.scheduleTemplateId || config.emailjs.templateId;

            // Send email via EmailJS
            const response = await emailjs.send(
                config.emailjs.serviceId,
                scheduleTemplateId,
                {
                    from_name: data.name,
                    from_email: data.email,
                    phone: data.phone || 'Not provided',
                    organization: data.organization,
                    preferred_dates: data.dates || 'Not specified',
                    schedule_details: scheduleDetails,
                    additional_notes: data.notes || 'None provided',
                    to_email: 'info@hellohope.ca'
                }
            );

            if (response.status === 200) {
                // Success
                showMessage('success', 'Schedule request sent successfully! We\'ll be in touch within 24-48 hours.');
                
                // Track event
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'schedule_submitted', {
                        'event_category': 'schedule_builder',
                        'event_label': `${activeSchedule.length} programs`,
                        'value': activeSchedule.length
                    });
                }

                // Reset after delay
                setTimeout(() => {
                    form.reset();
                    activeSchedule = [];
                    hideContactForm();
                    updateScheduleDisplay();
                    updateProgramCards();
                }, 3000);
            }
        } catch (error) {
            console.error('Error:', error);
            showMessage('error', 'Sorry, there was an error sending your request. Please try again or contact us directly.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }

    // Show message
    function showMessage(type, text) {
        const existingMessages = document.querySelectorAll('.message');
        existingMessages.forEach(msg => msg.remove());

        const message = document.createElement('div');
        message.className = `message message-${type}`;
        message.innerHTML = `
            <svg viewBox="0 0 24 24" fill="currentColor">
                ${type === 'success' 
                    ? '<path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>'
                    : '<path d="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>'
                }
            </svg>
            ${text}
        `;

        const form = document.getElementById('scheduleContactForm');
        form.parentNode.insertBefore(message, form);

        // Remove after 5 seconds
        setTimeout(() => message.remove(), 5000);
    }
});

// Add spin animation for loading
{
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
}
