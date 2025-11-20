// Initialize
let zIndexCounter = 1000;
const openWindows = new Map();

// App icon mapping
const appIcons = {
    thispc: 'icons/pc.png',
    recyclebin: 'icons/recyclebin.png',
    edge: 'icons/edge.png',
    explorer: 'icons/file-explorer.png',
    settings: 'icons/settings.png',
    calculator: 'icons/calculator.png'
};

// Update date and time
function updateDateTime() {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
    });
    const date = now.toLocaleDateString('en-US', { 
        month: 'numeric', 
        day: 'numeric',
        year: 'numeric'
    });
    
    document.querySelector('.time').textContent = time;
    document.querySelector('.date').textContent = date;
}

updateDateTime();
setInterval(updateDateTime, 1000);

// Start menu toggle
const startButton = document.querySelector('.start-button');
const startMenu = document.querySelector('.start-menu');

startButton.addEventListener('click', (e) => {
    e.stopPropagation();
    startMenu.classList.toggle('hidden');
});

document.addEventListener('click', (e) => {
    if (!startMenu.contains(e.target) && !startButton.contains(e.target)) {
        startMenu.classList.add('hidden');
    }
});

// App content templates
const appTemplates = {
    thispc: {
        title: 'This PC',
        content: `
            <div style="display: flex; flex-direction: column; height: 100%;">
                <div style="display: flex; gap: 8px; margin-bottom: 16px;">
                    <button style="padding: 8px 16px; background: white; border: 1px solid #ddd; border-radius: 4px; cursor: pointer;">← Back</button>
                    <button style="padding: 8px 16px; background: white; border: 1px solid #ddd; border-radius: 4px; cursor: pointer;">→ Forward</button>
                    <button style="padding: 8px 16px; background: white; border: 1px solid #ddd; border-radius: 4px; cursor: pointer;">↑ Up</button>
                </div>
                <div style="flex: 1; background: white; border-radius: 8px; padding: 20px;">
                    <h2 style="margin-bottom: 20px;">This PC</h2>
                    <div style="margin-bottom: 24px;">
                        <h3 style="font-size: 14px; margin-bottom: 12px; color: #666;">Devices and drives</h3>
                        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px;">
                            <div style="padding: 16px; background: #f8f9fa; border-radius: 8px; text-align: center;">
                                <div style="width: 48px; height: 48px; background: #0078d4; border-radius: 4px; margin: 0 auto 12px;"></div>
                                <div style="font-size: 13px; font-weight: 500;">Local Disk (C:)</div>
                                <div style="font-size: 11px; color: #666; margin-top: 4px;">237 GB free of 476 GB</div>
                            </div>
                            <div style="padding: 16px; background: #f8f9fa; border-radius: 8px; text-align: center;">
                                <div style="width: 48px; height: 48px; background: #107c10; border-radius: 4px; margin: 0 auto 12px;"></div>
                                <div style="font-size: 13px; font-weight: 500;">Local Disk (D:)</div>
                                <div style="font-size: 11px; color: #666; margin-top: 4px;">450 GB free of 500 GB</div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h3 style="font-size: 14px; margin-bottom: 12px; color: #666;">Folders</h3>
                        <div style="display: flex; flex-direction: column; gap: 8px;">
                            <div style="padding: 12px; display: flex; align-items: center; gap: 12px; border-radius: 4px; cursor: pointer; transition: background 0.2s;" onmouseover="this.style.background='#f0f0f0'" onmouseout="this.style.background='transparent'">
                                <div style="width: 32px; height: 32px; background: #ffd700; border-radius: 4px;"></div>
                                <span>Documents</span>
                            </div>
                            <div style="padding: 12px; display: flex; align-items: center; gap: 12px; border-radius: 4px; cursor: pointer; transition: background 0.2s;" onmouseover="this.style.background='#f0f0f0'" onmouseout="this.style.background='transparent'">
                                <div style="width: 32px; height: 32px; background: #ff6b6b; border-radius: 4px;"></div>
                                <span>Downloads</span>
                            </div>
                            <div style="padding: 12px; display: flex; align-items: center; gap: 12px; border-radius: 4px; cursor: pointer; transition: background 0.2s;" onmouseover="this.style.background='#f0f0f0'" onmouseout="this.style.background='transparent'">
                                <div style="width: 32px; height: 32px; background: #4ecdc4; border-radius: 4px;"></div>
                                <span>Pictures</span>
                            </div>
                            <div style="padding: 12px; display: flex; align-items: center; gap: 12px; border-radius: 4px; cursor: pointer; transition: background 0.2s;" onmouseover="this.style.background='#f0f0f0'" onmouseout="this.style.background='transparent'">
                                <div style="width: 32px; height: 32px; background: #9b59b6; border-radius: 4px;"></div>
                                <span>Videos</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    recyclebin: {
        title: 'Recycle Bin',
        content: `
            <div style="display: flex; flex-direction: column; height: 100%; background: white; border-radius: 8px; padding: 20px;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid #eee;">
                    <h2 style="margin: 0;">Recycle Bin</h2>
                    <button style="padding: 8px 16px; background: #0078d4; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 13px;">Empty Recycle Bin</button>
                </div>
                <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #666;">
                    <div style="width: 80px; height: 80px; background: #f0f0f0; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 16px; font-size: 40px;">🗑️</div>
                    <h3 style="font-size: 18px; margin-bottom: 8px; color: #333;">Recycle Bin is empty</h3>
                    <p style="font-size: 13px;">Items moved to the Recycle Bin will appear here</p>
                </div>
            </div>
        `
    },
    edge: {
        title: 'Microsoft Edge',
        content: `
            <div style="display: flex; flex-direction: column; height: 100%;">
                <div style="background: #f3f3f3; padding: 12px; border-radius: 8px; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
                    <input type="text" placeholder="Search or enter web address" style="flex: 1; padding: 8px 12px; border: 1px solid #ddd; border-radius: 4px; outline: none;">
                </div>
                <div style="flex: 1; background: white; border-radius: 8px; padding: 40px; text-align: center;">
                    <h2 style="color: #0078d4; margin-bottom: 16px;">Welcome to Microsoft Edge</h2>
                    <p style="color: #666;">Your fast and secure browser</p>
                </div>
            </div>
        `
    },
    explorer: {
        title: 'File Explorer',
        content: `
            <div style="display: flex; flex-direction: column; height: 100%;">
                <div style="display: flex; gap: 8px; margin-bottom: 16px;">
                    <button style="padding: 8px 16px; background: white; border: 1px solid #ddd; border-radius: 4px; cursor: pointer;">← Back</button>
                    <button style="padding: 8px 16px; background: white; border: 1px solid #ddd; border-radius: 4px; cursor: pointer;">→ Forward</button>
                    <button style="padding: 8px 16px; background: white; border: 1px solid #ddd; border-radius: 4px; cursor: pointer;">↑ Up</button>
                </div>
                <div style="flex: 1; background: white; border-radius: 8px; padding: 20px;">
                    <div style="margin-bottom: 20px;">
                        <h3 style="font-size: 16px; margin-bottom: 12px;">Quick Access</h3>
                        <div style="display: flex; flex-direction: column; gap: 8px;">
                            <div style="padding: 8px; display: flex; align-items: center; gap: 12px;">
                                <div style="width: 32px; height: 32px; background: #ffd700; border-radius: 4px;"></div>
                                <span>Documents</span>
                            </div>
                            <div style="padding: 8px; display: flex; align-items: center; gap: 12px;">
                                <div style="width: 32px; height: 32px; background: #ff6b6b; border-radius: 4px;"></div>
                                <span>Downloads</span>
                            </div>
                            <div style="padding: 8px; display: flex; align-items: center; gap: 12px;">
                                <div style="width: 32px; height: 32px; background: #4ecdc4; border-radius: 4px;"></div>
                                <span>Pictures</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    settings: {
        title: 'Settings',
        content: `
            <div style="display: flex; gap: 20px; height: 100%;">
                <div style="width: 200px; background: white; border-radius: 8px; padding: 16px;">
                    <div style="padding: 12px; margin-bottom: 8px; background: #e3f2fd; border-radius: 4px; cursor: pointer;">System</div>
                    <div style="padding: 12px; margin-bottom: 8px; border-radius: 4px; cursor: pointer;">Personalization</div>
                    <div style="padding: 12px; margin-bottom: 8px; border-radius: 4px; cursor: pointer;">Apps</div>
                    <div style="padding: 12px; margin-bottom: 8px; border-radius: 4px; cursor: pointer;">Accounts</div>
                    <div style="padding: 12px; border-radius: 4px; cursor: pointer;">Privacy</div>
                </div>
                <div style="flex: 1; background: white; border-radius: 8px; padding: 20px;">
                    <h2 style="margin-bottom: 20px;">System Settings</h2>
                    <div style="margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid #eee;">
                        <h3 style="font-size: 14px; margin-bottom: 8px;">Display</h3>
                        <p style="font-size: 12px; color: #666;">Adjust screen brightness and resolution</p>
                    </div>
                    <div style="margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid #eee;">
                        <h3 style="font-size: 14px; margin-bottom: 8px;">Sound</h3>
                        <p style="font-size: 12px; color: #666;">Manage audio devices and volume</p>
                    </div>
                    <div style="margin-bottom: 16px;">
                        <h3 style="font-size: 14px; margin-bottom: 8px;">Notifications</h3>
                        <p style="font-size: 12px; color: #666;">Configure notification settings</p>
                    </div>
                </div>
            </div>
        `
    },
    calculator: {
        title: 'Calculator',
        content: `
            <div style="display: flex; flex-direction: column; align-items: center; padding: 20px;">
                <div style="width: 300px; background: white; border-radius: 12px; padding: 20px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                    <div id="calc-display" style="background: #f5f5f5; padding: 20px; margin-bottom: 16px; border-radius: 8px; text-align: right; font-size: 32px; font-weight: 300; min-height: 60px;">0</div>
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #f0f0f0; border-radius: 8px; cursor: pointer;">7</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #f0f0f0; border-radius: 8px; cursor: pointer;">8</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #f0f0f0; border-radius: 8px; cursor: pointer;">9</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #e0e0e0; border-radius: 8px; cursor: pointer;">÷</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #f0f0f0; border-radius: 8px; cursor: pointer;">4</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #f0f0f0; border-radius: 8px; cursor: pointer;">5</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #f0f0f0; border-radius: 8px; cursor: pointer;">6</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #e0e0e0; border-radius: 8px; cursor: pointer;">×</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #f0f0f0; border-radius: 8px; cursor: pointer;">1</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #f0f0f0; border-radius: 8px; cursor: pointer;">2</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #f0f0f0; border-radius: 8px; cursor: pointer;">3</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #e0e0e0; border-radius: 8px; cursor: pointer;">-</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #f0f0f0; border-radius: 8px; cursor: pointer;">0</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #f0f0f0; border-radius: 8px; cursor: pointer;">.</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #0078d4; color: white; border-radius: 8px; cursor: pointer;">=</button>
                        <button class="calc-btn" style="padding: 20px; font-size: 18px; border: none; background: #e0e0e0; border-radius: 8px; cursor: pointer;">+</button>
                    </div>
                    <button class="calc-btn" style="width: 100%; margin-top: 8px; padding: 12px; font-size: 16px; border: none; background: #ff4444; color: white; border-radius: 8px; cursor: pointer;">C</button>
                </div>
            </div>
        `
    }
};

// Create window
function createWindow(appName) {
    if (openWindows.has(appName)) {
        const existingWindow = openWindows.get(appName);
        if (existingWindow.style.display === 'none') {
            existingWindow.style.display = 'flex';
            existingWindow.style.zIndex = ++zIndexCounter;
            updateTaskbarApp(appName, true);
        } else {
            existingWindow.style.zIndex = ++zIndexCounter;
        }
        return;
    }

    const template = appTemplates[appName];
    if (!template) return;

    const windowEl = document.createElement('div');
    windowEl.className = 'window';
    windowEl.style.zIndex = ++zIndexCounter;
    windowEl.style.top = Math.random() * 100 + 50 + 'px';
    windowEl.style.left = Math.random() * 200 + 100 + 'px';
    windowEl.style.width = '800px';
    windowEl.style.height = '600px';

    windowEl.innerHTML = `
        <div class="window-titlebar">
            <div class="window-title">${template.title}</div>
            <div class="window-controls">
                <div class="window-control minimize">−</div>
                <div class="window-control maximize">□</div>
                <div class="window-control close">×</div>
            </div>
        </div>
        <div class="window-content">${template.content}</div>
    `;

    document.querySelector('.windows-container').appendChild(windowEl);
    openWindows.set(appName, windowEl);

    // Add to taskbar
    addToTaskbar(appName, template.title);

    // Window controls
    const titlebar = windowEl.querySelector('.window-titlebar');
    const minimizeBtn = windowEl.querySelector('.minimize');
    const maximizeBtn = windowEl.querySelector('.maximize');
    const closeBtn = windowEl.querySelector('.close');

    // Dragging
    let isDragging = false;
    let currentX, currentY, initialX, initialY;

    titlebar.addEventListener('mousedown', dragStart);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', dragEnd);

    function dragStart(e) {
        if (e.target.closest('.window-control')) return;
        if (windowEl.classList.contains('maximized')) return;
        
        isDragging = true;
        initialX = e.clientX - windowEl.offsetLeft;
        initialY = e.clientY - windowEl.offsetTop;
        windowEl.style.zIndex = ++zIndexCounter;
    }

    function drag(e) {
        if (!isDragging) return;
        e.preventDefault();
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
        windowEl.style.left = currentX + 'px';
        windowEl.style.top = currentY + 'px';
    }

    function dragEnd() {
        isDragging = false;
    }

    // Minimize
    minimizeBtn.addEventListener('click', () => {
        windowEl.style.display = 'none';
        updateTaskbarApp(appName, false);
    });

    // Maximize
    maximizeBtn.addEventListener('click', () => {
        windowEl.classList.toggle('maximized');
    });

    // Close
    closeBtn.addEventListener('click', () => {
        windowEl.style.animation = 'windowClose 0.2s ease forwards';
        setTimeout(() => {
            windowEl.remove();
            openWindows.delete(appName);
            removeFromTaskbar(appName);
        }, 200);
    });

    // Add close animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes windowClose {
            to {
                opacity: 0;
                transform: scale(0.8) translateY(50px);
            }
        }
    `;
    document.head.appendChild(style);

    // Bring to front on click
    windowEl.addEventListener('mousedown', () => {
        windowEl.style.zIndex = ++zIndexCounter;
    });

    // Calculator functionality
    if (appName === 'calculator') {
        setupCalculator(windowEl);
    }
}

// Calculator logic
function setupCalculator(windowEl) {
    const display = windowEl.querySelector('#calc-display');
    let currentValue = '0';
    let previousValue = '';
    let operation = null;

    windowEl.querySelectorAll('.calc-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const value = btn.textContent;

            if (value === 'C') {
                currentValue = '0';
                previousValue = '';
                operation = null;
                display.textContent = currentValue;
                return;
            }

            if (['+', '-', '×', '÷'].includes(value)) {
                if (currentValue !== '0') {
                    previousValue = currentValue;
                    currentValue = '0';
                    operation = value;
                }
                return;
            }

            if (value === '=') {
                if (operation && previousValue) {
                    const prev = parseFloat(previousValue);
                    const curr = parseFloat(currentValue);
                    let result;

                    switch (operation) {
                        case '+': result = prev + curr; break;
                        case '-': result = prev - curr; break;
                        case '×': result = prev * curr; break;
                        case '÷': result = prev / curr; break;
                    }

                    currentValue = result.toString();
                    previousValue = '';
                    operation = null;
                    display.textContent = currentValue;
                }
                return;
            }

            if (value === '.') {
                if (!currentValue.includes('.')) {
                    currentValue += '.';
                }
            } else {
                if (currentValue === '0') {
                    currentValue = value;
                } else {
                    currentValue += value;
                }
            }

            display.textContent = currentValue;
        });
    });
}

// Taskbar management
function addToTaskbar(appName, title) {
    // Check if already exists
    if (document.querySelector(`.taskbar-app[data-app="${appName}"]`)) {
        updateTaskbarApp(appName, true);
        return;
    }

    const pinnedApps = document.querySelector('.pinned-apps');
    const taskbarApp = document.createElement('div');
    taskbarApp.className = 'taskbar-app active';
    taskbarApp.dataset.app = appName;
    taskbarApp.title = title;
    
    const iconSrc = appIcons[appName];
    taskbarApp.innerHTML = `<img src="${iconSrc}" alt="${title}">`;
    
    taskbarApp.addEventListener('click', () => {
        const window = openWindows.get(appName);
        if (window) {
            if (window.style.display === 'none') {
                window.style.display = 'flex';
                window.style.zIndex = ++zIndexCounter;
                taskbarApp.classList.add('active');
            } else if (window.style.zIndex < zIndexCounter) {
                window.style.zIndex = ++zIndexCounter;
            } else {
                window.style.display = 'none';
                taskbarApp.classList.remove('active');
            }
        }
    });
    
    pinnedApps.appendChild(taskbarApp);
}

function updateTaskbarApp(appName, isActive) {
    const taskbarApp = document.querySelector(`.taskbar-app[data-app="${appName}"]`);
    if (taskbarApp) {
        if (isActive) {
            taskbarApp.classList.add('active');
        } else {
            taskbarApp.classList.remove('active');
        }
    }
}

function removeFromTaskbar(appName) {
    const taskbarApp = document.querySelector(`.taskbar-app[data-app="${appName}"]`);
    if (taskbarApp) {
        taskbarApp.style.animation = 'taskbarAppDisappear 0.2s ease forwards';
        setTimeout(() => {
            taskbarApp.remove();
        }, 200);
    }
}

// Add disappear animation
const style = document.createElement('style');
style.textContent = `
    @keyframes taskbarAppDisappear {
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
`;
document.head.appendChild(style);

// Desktop icons click
document.querySelectorAll('.desktop-icons .icon').forEach(icon => {
    icon.addEventListener('dblclick', () => {
        const appName = icon.dataset.app;
        createWindow(appName);
        startMenu.classList.add('hidden');
    });
});

// Start menu apps click
document.querySelectorAll('.start-app').forEach(app => {
    app.addEventListener('click', () => {
        const appName = app.dataset.app;
        createWindow(appName);
        startMenu.classList.add('hidden');
    });
});